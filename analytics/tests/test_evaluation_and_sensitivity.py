"""Unit tests for Phase 1 Research Validity: Evaluation, CIs, and Sensitivity Analysis."""

import json
from pathlib import Path
import pytest
import pandas as pd

from analysis.skill_gap import SkillGapAnalyzer, compute_wilson_ci, compute_bootstrap_gap_ci
from evaluation.evaluate_extractor import evaluate_extractor, compute_metrics, AMBIGUOUS_SKILLS


@pytest.fixture
def sample_survey_df():
    return pd.DataFrame([
        {
            "Timestamp": "06/10/2026 06:10:33",
            "1. Current Status?": "Student (MCA/BCA/B.Tech)",
            "6. Most essential programming language today? (Select up to 3)": "Python, SQL, Java",
            "7. Most demanded modern tool/skill? (Select up to 2)": "Cloud (AWS/Azure/GCP), DevOps, Docker & CI/CD",
        },
        {
            "Timestamp": "06/10/2026 06:11:23",
            "1. Current Status?": "Working Professional",
            "6. Most essential programming language today? (Select up to 3)": "Python, Java",
            "7. Most demanded modern tool/skill? (Select up to 2)": "AI / LLM & Prompt Tools",
        },
        {
            "Timestamp": "06/10/2026 06:12:00",
            "1. Current Status?": "Fresher / Active Job Seeker",
            "6. Most essential programming language today? (Select up to 3)": "JavaScript / TypeScript, Python",
            "7. Most demanded modern tool/skill? (Select up to 2)": "Cloud (AWS/Azure/GCP)",
        },
    ])


def test_wilson_confidence_interval():
    # 20% on n=10000
    ci = compute_wilson_ci(20.0, 10000)
    assert len(ci) == 2
    assert ci[0] <= 20.0 <= ci[1]
    assert 19.0 <= ci[0] <= 20.0
    assert 20.0 <= ci[1] <= 21.0

    # Boundary conditions
    assert compute_wilson_ci(0.0, 100) == [0.0, pytest.approx(3.62, 0.5)]
    assert compute_wilson_ci(50.0, 0) == [0.0, 0.0]


def test_bootstrap_gap_confidence_interval():
    ci = compute_bootstrap_gap_ci(ind_demand=25.0, st_pct=15.0, n_students=200, n_iterations=200)
    assert len(ci) == 2
    assert ci[0] <= ci[1]
    # Gap is 10%, CI should be around 10%
    assert 3.0 <= ci[0] <= 10.0
    assert 10.0 <= ci[1] <= 18.0


def test_proficiency_weighted_scores(sample_survey_df):
    analyzer = SkillGapAnalyzer(sample_survey_df)
    student_data = analyzer.extract_student_skills()

    assert "Python" in student_data
    assert student_data["Python"]["percentage"] == 100.0
    # Weighted percentage should be between 50% and 100%
    assert 50.0 <= student_data["Python"]["weighted_percentage"] <= 100.0

    gaps = analyzer.compute_skill_gaps()
    for g in gaps:
        assert "demand_ci" in g
        assert "student_ci" in g
        assert "gap_ci" in g
        assert "student_weighted_pct" in g
        assert "weighted_gap_pct" in g
        assert g["demand_ci"][0] <= g["demand_ci"][1]
        assert g["student_ci"][0] <= g["student_ci"][1]
        assert g["gap_ci"][0] <= g["gap_ci"][1]


def test_sensitivity_analysis(sample_survey_df):
    analyzer = SkillGapAnalyzer(sample_survey_df)
    sens = analyzer.perform_sensitivity_analysis()

    assert "regimes_evaluated" in sens
    assert len(sens["regimes_evaluated"]) == 5
    for r in sens["regimes_evaluated"]:
        assert "regime_name" in r
        assert "spearman_correlation" in r
        assert -1.0 <= r["spearman_correlation"] <= 1.0
        assert "rank_stability_pct" in r
        assert 0.0 <= r["rank_stability_pct"] <= 100.0

    assert "skill_stability" in sens
    assert len(sens["skill_stability"]) == 16


def test_extractor_evaluation(tmp_path):
    template_path = Path("data/eval/gold_template.csv")
    out_json = tmp_path / "test_eval.json"

    res = evaluate_extractor(template_path, out_json)

    assert "overall" in res
    assert 0.0 <= res["overall"]["precision"] <= 1.0
    assert 0.0 <= res["overall"]["recall"] <= 1.0
    assert 0.0 <= res["overall"]["f1_score"] <= 1.0

    assert "ambiguous_skills" in res
    amb_skills = [s["skill"] for s in res["ambiguous_skills"]]
    for amb in AMBIGUOUS_SKILLS:
        assert amb in amb_skills
