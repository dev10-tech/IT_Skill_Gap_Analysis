"""Association Rule Mining module for Phase 6 (Section 6.4).

Computes:
- Skill co-occurrence counts and pairwise frequencies
- Frequent itemsets using FP-Growth
- Association rules: Support, Confidence, Lift, Leverage, and Conviction
- Ranking of top directional rules (e.g. {Java} -> {Spring Boot})
"""

from __future__ import annotations

import logging
import sys
from collections import Counter, defaultdict
from itertools import combinations
from pathlib import Path
from typing import Any

# Ensure analytics/src is in sys.path
src_dir = str(Path(__file__).resolve().parents[1])
if src_dir not in sys.path:
    sys.path.insert(0, src_dir)

import pandas as pd
from mlxtend.frequent_patterns import association_rules, fpgrowth
from mlxtend.preprocessing import TransactionEncoder

from extraction.extractor import SkillExtractor

LOGGER = logging.getLogger(__name__)


class AssociationRuleMiner:
    """Mines frequent skill itemsets and association rules from job description skill transactions."""

    def __init__(
        self,
        dataframe: pd.DataFrame,
        extractor: SkillExtractor | None = None,
        transactions: list[list[str]] | None = None,
        min_support: float = 0.01,
        min_confidence: float = 0.2,
        min_lift: float = 1.2,
    ) -> None:
        self.df = dataframe.copy()
        self.extractor = extractor or SkillExtractor()
        self._precomputed_transactions = transactions
        self.min_support = min_support
        self.min_confidence = min_confidence
        self.min_lift = min_lift
        self.desc_col = "description_clean" if "description_clean" in self.df.columns else "Description"

    def extract_transactions(self) -> list[list[str]]:
        """Extract lists of unique canonical skills for each job posting."""
        if self._precomputed_transactions is not None:
            return self._precomputed_transactions

        transactions: list[list[str]] = []
        if self.desc_col not in self.df.columns:
            return transactions

        for _, row in self.df.iterrows():
            text = str(row[self.desc_col]) if pd.notna(row[self.desc_col]) else ""
            unique_skills = self.extractor.extract_unique(text)
            skill_names = sorted(list({s["canonical_name"] for s in unique_skills}))
            if skill_names:
                transactions.append(skill_names)

        LOGGER.info("Extracted %d non-empty skill transactions", len(transactions))
        return transactions

    def compute_pairwise_cooccurrence(self, top_n: int = 50) -> list[dict[str, Any]]:
        """Compute the most frequent pairwise skill co-occurrences."""
        transactions = self.extract_transactions()
        total_transactions = len(transactions)
        pair_counts: Counter[tuple[str, str]] = Counter()

        for tx in transactions:
            for pair in combinations(sorted(tx), 2):
                pair_counts[pair] += 1

        results: list[dict[str, Any]] = []
        for (skill_a, skill_b), count in pair_counts.most_common(top_n):
            support = count / total_transactions if total_transactions > 0 else 0.0
            results.append({
                "skill_a": skill_a,
                "skill_b": skill_b,
                "pair": f"{skill_a} + {skill_b}",
                "cooccurrence_count": count,
                "support": round(support, 4),
                "support_pct": round(support * 100, 2),
            })
        return results

    def mine_rules(self) -> dict[str, Any]:
        """Mine frequent itemsets and generate association rules using FP-Growth."""
        transactions = self.extract_transactions()
        total_transactions = len(transactions)

        if total_transactions < 2:
            LOGGER.warning("Not enough transactions (%d) for rule mining", total_transactions)
            return {
                "total_transactions": total_transactions,
                "frequent_itemsets_count": 0,
                "rules_count": 0,
                "pairwise_cooccurrence": [],
                "top_rules": [],
            }

        # 1. One-hot encode transactions
        te = TransactionEncoder()
        te_ary = te.fit(transactions).transform(transactions)
        df_encoded = pd.DataFrame(te_ary, columns=te.columns_)

        # 2. Frequent itemsets via FP-Growth
        LOGGER.info("Mining frequent itemsets with min_support=%.4f", self.min_support)
        frequent_itemsets = fpgrowth(df_encoded, min_support=self.min_support, use_colnames=True)

        if frequent_itemsets.empty:
            LOGGER.warning("No frequent itemsets found with min_support=%.4f", self.min_support)
            pairwise = self.compute_pairwise_cooccurrence()
            return {
                "total_transactions": total_transactions,
                "frequent_itemsets_count": 0,
                "rules_count": 0,
                "pairwise_cooccurrence": pairwise,
                "top_rules": [],
            }

        LOGGER.info("Found %d frequent itemsets", len(frequent_itemsets))

        # 3. Association rules
        LOGGER.info("Generating association rules with min_confidence=%.2f", self.min_confidence)
        try:
            rules_df = association_rules(
                frequent_itemsets,
                metric="confidence",
                min_threshold=self.min_confidence,
            )
        except ValueError as err:
            LOGGER.warning("Rule extraction failed: %s", err)
            rules_df = pd.DataFrame()

        formatted_rules: list[dict[str, Any]] = []
        if not rules_df.empty:
            # Filter by lift
            filtered = rules_df[rules_df["lift"] >= self.min_lift].copy()
            # Sort by lift descending, then confidence descending
            filtered.sort_values(by=["lift", "confidence"], ascending=[False, False], inplace=True)

            for rank, (_, r) in enumerate(filtered.iterrows(), 1):
                ante = sorted(list(r["antecedents"]))
                cons = sorted(list(r["consequents"]))
                rule_str = f"{{{', '.join(ante)}}} → {{{', '.join(cons)}}}"

                formatted_rules.append({
                    "rank": rank,
                    "rule": rule_str,
                    "antecedents": ante,
                    "consequents": cons,
                    "support": round(float(r["support"]), 4),
                    "support_pct": round(float(r["support"]) * 100, 2),
                    "confidence": round(float(r["confidence"]), 4),
                    "confidence_pct": round(float(r["confidence"]) * 100, 2),
                    "lift": round(float(r["lift"]), 3),
                    "leverage": round(float(r.get("leverage", 0.0)), 4),
                    "conviction": round(float(r.get("conviction", 1.0)), 3) if pd.notna(r.get("conviction")) and r.get("conviction") != float("inf") else 999.0,
                })

        pairwise = self.compute_pairwise_cooccurrence()

        return {
            "total_transactions": total_transactions,
            "min_support_used": self.min_support,
            "min_confidence_used": self.min_confidence,
            "min_lift_used": self.min_lift,
            "frequent_itemsets_count": len(frequent_itemsets),
            "rules_count": len(formatted_rules),
            "pairwise_cooccurrence": pairwise,
            "top_rules": formatted_rules,
        }
