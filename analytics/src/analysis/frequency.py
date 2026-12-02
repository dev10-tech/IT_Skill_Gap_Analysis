"""Frequency Analysis module for Phase 6 (Section 6.1).

Computes:
- Top skills overall with posting counts, mentions, penetration percentages, and ranks
- Category rankings across the 17 taxonomy categories
- Role-wise skill profiles for all 25 IT domains with role affinity metrics
"""

from __future__ import annotations

import logging
import sys
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

# Ensure analytics/src is in sys.path
src_dir = str(Path(__file__).resolve().parents[1])
if src_dir not in sys.path:
    sys.path.insert(0, src_dir)

import pandas as pd

from extraction.extractor import SkillExtractor

LOGGER = logging.getLogger(__name__)


class FrequencyAnalyzer:
    """Performs comprehensive skill frequency and role-wise distribution analysis."""

    def __init__(self, dataframe: pd.DataFrame, extractor: SkillExtractor | None = None) -> None:
        self.df = dataframe.copy()
        self.extractor = extractor or SkillExtractor()
        self.desc_col = "description_clean" if "description_clean" in self.df.columns else "Description"
        self.role_col = "query_clean" if "query_clean" in self.df.columns else "Query"

    def analyze(self) -> dict[str, Any]:
        """Execute frequency analysis across all job postings."""
        total_jobs = len(self.df)
        LOGGER.info("Running frequency analysis on %d jobs", total_jobs)

        if total_jobs == 0 or self.desc_col not in self.df.columns:
            return {
                "total_jobs": total_jobs,
                "top_skills": [],
                "category_ranking": [],
                "role_wise_skills": {},
            }

        skill_postings: Counter[str] = Counter()
        skill_mentions: Counter[str] = Counter()
        skill_category_map: dict[str, str] = {}
        category_mentions: Counter[str] = Counter()
        category_postings: Counter[str] = Counter()
        category_skills: dict[str, set[str]] = defaultdict(set)

        role_job_counts: Counter[str] = Counter()
        role_skill_postings: dict[str, Counter[str]] = defaultdict(Counter)
        role_skill_mentions: dict[str, Counter[str]] = defaultdict(Counter)
        transactions: list[list[str]] = []

        for _, row in self.df.iterrows():
            text = str(row[self.desc_col]) if pd.notna(row[self.desc_col]) else ""
            role = str(row[self.role_col]) if self.role_col in self.df.columns and pd.notna(row[self.role_col]) else "Unknown"
            role_job_counts[role] += 1

            unique_skills = self.extractor.extract_unique(text)
            sk_names = sorted(list({s["canonical_name"] for s in unique_skills}))
            if sk_names:
                transactions.append(sk_names)

            seen_categories_in_job: set[str] = set()

            for s in unique_skills:
                cname = s["canonical_name"]
                cat = s["category"]
                cnt = s["count"]

                skill_postings[cname] += 1
                skill_mentions[cname] += cnt
                skill_category_map[cname] = cat

                category_mentions[cat] += cnt
                category_skills[cat].add(cname)
                seen_categories_in_job.add(cat)

                role_skill_postings[role][cname] += 1
                role_skill_mentions[role][cname] += cnt

            for cat in seen_categories_in_job:
                category_postings[cat] += 1

        # 1. Top skills list
        top_skills: list[dict[str, Any]] = []
        for rank, (skill, p_count) in enumerate(skill_postings.most_common(), 1):
            top_skills.append({
                "rank": rank,
                "skill": skill,
                "category": skill_category_map.get(skill, "Unknown"),
                "postings_count": p_count,
                "postings_percentage": round((p_count / total_jobs) * 100, 2),
                "total_mentions": skill_mentions[skill],
                "avg_mentions_per_relevant_job": round(skill_mentions[skill] / p_count, 2) if p_count > 0 else 0.0,
            })

        # 2. Category rankings
        total_all_mentions = sum(category_mentions.values())
        category_rankings: list[dict[str, Any]] = []
        for rank, (cat, mentions) in enumerate(category_mentions.most_common(), 1):
            p_count = category_postings[cat]
            top_in_cat = [
                s["skill"]
                for s in top_skills
                if s["category"] == cat
            ][:5]

            category_rankings.append({
                "rank": rank,
                "category": cat,
                "total_mentions": mentions,
                "mention_share_percentage": round((mentions / total_all_mentions) * 100, 2) if total_all_mentions > 0 else 0.0,
                "postings_count": p_count,
                "postings_percentage": round((p_count / total_jobs) * 100, 2),
                "unique_skills_active": len(category_skills[cat]),
                "top_skills": top_in_cat,
            })

        # 3. Role-wise skills
        role_wise: dict[str, Any] = {}
        for role, r_count in role_job_counts.items():
            counter = role_skill_postings[role]
            top_role_skills: list[dict[str, Any]] = []

            for rank, (sk, count) in enumerate(counter.most_common(20), 1):
                role_pct = round((count / r_count) * 100, 2)
                overall_pct = (skill_postings[sk] / total_jobs) * 100 if total_jobs > 0 else 0.0
                # Affinity / specificity index: ratio of role penetration to overall penetration
                affinity = round(role_pct / overall_pct, 2) if overall_pct > 0 else 1.0

                top_role_skills.append({
                    "rank": rank,
                    "skill": sk,
                    "category": skill_category_map.get(sk, "Unknown"),
                    "role_postings_count": count,
                    "role_percentage": role_pct,
                    "affinity_index": affinity,
                })

            role_wise[role] = {
                "total_jobs": r_count,
                "unique_skills_in_role": len(counter),
                "top_skills": top_role_skills,
            }

        return {
            "total_jobs": total_jobs,
            "total_mentions": total_all_mentions,
            "unique_skills_identified": len(skill_postings),
            "top_skills": top_skills,
            "category_rankings": category_rankings,
            "role_wise_skills": role_wise,
            "transactions": transactions,
        }

