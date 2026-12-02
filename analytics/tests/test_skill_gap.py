import json
from pathlib import Path
import pandas as pd
import pytest

from analysis.skill_gap import SkillGapAnalyzer


@pytest.fixture
def mock_survey_df():
    return pd.DataFrame([
        {
            "Timestamp": "06/10/2026 06:10:33",
            "Full Name": "Test User 1",
            "Email Address": "test1@example.com",
            "1. Current Status?": "Student (MCA/BCA/B.Tech)",
            "6. Most essential programming language today? (Select up to 3)": "Python, SQL, Java",
            "7. Most demanded modern tool/skill? (Select up to 2)": "Cloud (AWS/Azure/GCP), DevOps, Docker & CI/CD",
        },
        {
            "Timestamp": "06/10/2026 06:11:23",
            "Full Name": "Test User 2",
            "Email Address": "test2@example.com",
            "1. Current Status?": "Student (MCA/BCA/B.Tech)",
            "6. Most essential programming language today? (Select up to 3)": "Python, Java",
            "7. Most demanded modern tool/skill? (Select up to 2)": "AI / LLM & Prompt Tools",
        },
        {
            "Timestamp": "06/10/2026 06:12:00",
            "Full Name": "Test User 3",
            "Email Address": "test3@example.com",
            "1. Current Status?": "Fresher / Active Job Seeker",
            "6. Most essential programming language today? (Select up to 3)": "JavaScript / TypeScript, Python",
            "7. Most demanded modern tool/skill? (Select up to 2)": "Cloud (AWS/Azure/GCP)",
        },
    ])


def test_extract_student_skills(mock_survey_df):
    analyzer = SkillGapAnalyzer(mock_survey_df)
    student_skills = analyzer.extract_student_skills()

    assert "Python" in student_skills
    # 3 out of 3 selected Python -> 100%
    assert student_skills["Python"]["count"] == 3
    assert student_skills["Python"]["percentage"] == 100.0

    # 2 out of 3 selected Java -> 66.67%
    assert student_skills["Java"]["count"] == 2
    assert student_skills["Java"]["percentage"] == pytest.approx(66.67, 0.1)


def test_compute_skill_gaps(mock_survey_df):
    analyzer = SkillGapAnalyzer(mock_survey_df)
    gaps = analyzer.compute_skill_gaps()

    assert len(gaps) > 0
    # Every gap record has required keys
    for record in gaps:
        assert "skill" in record
        assert "industry_demand_pct" in record
        assert "student_skill_pct" in record
        assert "gap_pct" in record
        assert "priority_score" in record
        assert "status" in record
        assert "recommendation" in record


def test_generate_report_and_json(mock_survey_df, tmp_path):
    analyzer = SkillGapAnalyzer(mock_survey_df)
    out_json = tmp_path / "skill_gap.json"
    out_report = tmp_path / "report.md"

    res = analyzer.generate_report_and_json(out_json, out_report)

    assert out_json.exists()
    assert out_report.exists()
    assert "gaps" in res
    assert len(res["gaps"]) > 0

    content = out_report.read_text(encoding="utf-8")
    assert "# Phase 8 — Skill Gap Analysis" in content
