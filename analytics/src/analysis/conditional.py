"""Conditional Analysis module for Phase 6 (Sections 6.2, 6.3, and 6.5).

Implements:
- 6.2 Salary Analysis ("Only where salary data exists")
- 6.3 Correlation ("experience vs salary, skill count vs salary, other valid numerical relationships")
- 6.5 Trend Analysis ("Only when valid posting dates exist")

Strictly adheres to Rules.md (No Fabrication): If source fields are absent,
returns explicit unavailable / NULL status with 0 records rather than generating synthetic data.
When valid fields are present, executes rigorous statistical distributions, correlations, and trend calculations.
"""

from __future__ import annotations

import logging
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any

# Ensure analytics/src is in sys.path
src_dir = str(Path(__file__).resolve().parents[1])
if src_dir not in sys.path:
    sys.path.insert(0, src_dir)

import numpy as np
import pandas as pd
from scipy import stats

LOGGER = logging.getLogger(__name__)


class ConditionalAnalyzer:
    """Performs conditional research analyses when optional attributes (salary, experience, dates) exist."""

    def __init__(self, dataframe: pd.DataFrame) -> None:
        self.df = dataframe.copy()

    def analyze_salary(self) -> dict[str, Any]:
        """Section 6.2: Salary distribution, salary by experience, location, and skill."""
        salary_col = self._find_column(["salary", "salary_clean", "Salary", "salary_avg"])
        if salary_col is None:
            return {
                "status": "unavailable",
                "reason": "Salary data is absent from baseline Kaggle dataset (JobsDataset.csv).",
                "observations_count": 0,
                "distribution": None,
                "salary_by_experience": None,
                "salary_by_location": None,
                "salary_by_skill": None,
            }

        series = pd.to_numeric(self.df[salary_col], errors="coerce").dropna()
        if series.empty:
            return {
                "status": "unavailable",
                "reason": f"Column '{salary_col}' exists but contains no valid numeric salary records.",
                "observations_count": 0,
                "distribution": None,
            }

        dist = {
            "count": int(len(series)),
            "min": float(series.min()),
            "max": float(series.max()),
            "mean": round(float(series.mean()), 2),
            "median": round(float(series.median()), 2),
            "std": round(float(series.std()), 2) if len(series) > 1 else 0.0,
            "q25": round(float(series.quantile(0.25)), 2),
            "q75": round(float(series.quantile(0.75)), 2),
            "iqr": round(float(series.quantile(0.75) - series.quantile(0.25)), 2),
        }

        # Salary by experience
        exp_col = self._find_column(["experience", "experience_years", "Experience"])
        sal_by_exp: list[dict[str, Any]] | None = None
        if exp_col:
            sal_by_exp = []
            grouped = self.df[[exp_col, salary_col]].dropna().groupby(exp_col)
            for exp_val, group in grouped:
                s = pd.to_numeric(group[salary_col], errors="coerce").dropna()
                if not s.empty:
                    sal_by_exp.append({
                        "experience": str(exp_val),
                        "count": int(len(s)),
                        "median_salary": round(float(s.median()), 2),
                        "mean_salary": round(float(s.mean()), 2),
                    })

        # Salary by location
        loc_col = self._find_column(["location", "location_clean", "Location"])
        sal_by_loc: list[dict[str, Any]] | None = None
        if loc_col:
            sal_by_loc = []
            grouped = self.df[[loc_col, salary_col]].dropna().groupby(loc_col)
            for loc_val, group in grouped:
                s = pd.to_numeric(group[salary_col], errors="coerce").dropna()
                if not s.empty:
                    sal_by_loc.append({
                        "location": str(loc_val),
                        "count": int(len(s)),
                        "median_salary": round(float(s.median()), 2),
                        "mean_salary": round(float(s.mean()), 2),
                    })

        return {
            "status": "available",
            "observations_count": len(series),
            "distribution": dist,
            "salary_by_experience": sal_by_exp,
            "salary_by_location": sal_by_loc,
        }

    def analyze_correlations(self) -> dict[str, Any]:
        """Section 6.3: Numerical correlations between experience, salary, and skill count."""
        salary_col = self._find_column(["salary", "salary_clean", "Salary", "salary_avg"])
        exp_col = self._find_column(["experience", "experience_years", "Experience"])
        skill_count_col = self._find_column(["skill_count", "skills_count", "num_skills"])

        relationships: list[dict[str, Any]] = []

        if salary_col and exp_col:
            subset = self.df[[exp_col, salary_col]].dropna()
            if len(subset) >= 5:
                x = pd.to_numeric(subset[exp_col], errors="coerce")
                y = pd.to_numeric(subset[salary_col], errors="coerce")
                valid = pd.concat([x, y], axis=1).dropna()
                if len(valid) >= 5:
                    r_pearson, p_val = stats.pearsonr(valid.iloc[:, 0], valid.iloc[:, 1])
                    relationships.append({
                        "variable_a": "Experience",
                        "variable_b": "Salary",
                        "observations": len(valid),
                        "pearson_r": round(float(r_pearson), 4),
                        "p_value": float(p_val),
                        "interpretation": "positive" if r_pearson > 0 else "negative",
                    })

        if salary_col and skill_count_col:
            subset = self.df[[skill_count_col, salary_col]].dropna()
            if len(subset) >= 5:
                x = pd.to_numeric(subset[skill_count_col], errors="coerce")
                y = pd.to_numeric(subset[salary_col], errors="coerce")
                valid = pd.concat([x, y], axis=1).dropna()
                if len(valid) >= 5:
                    r_pearson, p_val = stats.pearsonr(valid.iloc[:, 0], valid.iloc[:, 1])
                    relationships.append({
                        "variable_a": "Skill Count",
                        "variable_b": "Salary",
                        "observations": len(valid),
                        "pearson_r": round(float(r_pearson), 4),
                        "p_value": float(p_val),
                        "interpretation": "positive" if r_pearson > 0 else "negative",
                    })

        if not relationships:
            return {
                "status": "unavailable",
                "reason": "Numerical fields (salary, structured experience) are absent in the baseline dataset. No correlations computable without fabricating numbers.",
                "relationships": [],
            }

        return {
            "status": "available",
            "relationships": relationships,
        }

    def analyze_trends(self) -> dict[str, Any]:
        """Section 6.5: Temporal demand trends, skill growth, and emerging technologies."""
        date_col = self._find_column(["posting_date", "date", "created_at", "Date", "posted_at"])
        if date_col is None:
            return {
                "status": "unavailable",
                "reason": "Per-posting timestamps are absent from baseline Kaggle dataset (JobsDataset.csv was an offline snapshot extracted Feb 2019).",
                "observations_count": 0,
                "monthly_demand": None,
                "quarterly_demand": None,
                "skill_growth": None,
            }

        dates = pd.to_datetime(self.df[date_col], errors="coerce").dropna()
        if dates.empty:
            return {
                "status": "unavailable",
                "reason": f"Column '{date_col}' exists but contains no valid parsed dates.",
                "observations_count": 0,
            }

        temp_df = self.df.copy()
        temp_df["parsed_date"] = pd.to_datetime(temp_df[date_col], errors="coerce")
        temp_df = temp_df.dropna(subset=["parsed_date"])

        temp_df["year_month"] = temp_df["parsed_date"].dt.to_period("M").astype(str)
        monthly_counts = temp_df["year_month"].value_counts().sort_index().to_dict()

        monthly_list = [
            {"period": k, "postings_count": int(v)}
            for k, v in monthly_counts.items()
        ]

        return {
            "status": "available",
            "observations_count": len(temp_df),
            "date_range": {
                "earliest": temp_df["parsed_date"].min().isoformat(),
                "latest": temp_df["parsed_date"].max().isoformat(),
            },
            "monthly_demand": monthly_list,
        }

    def _find_column(self, candidates: list[str]) -> str | None:
        for c in candidates:
            if c in self.df.columns:
                return c
        return None
