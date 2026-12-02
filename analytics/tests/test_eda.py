import json
from pathlib import Path
import pandas as pd
import pytest

from analysis.eda import DatasetEDA, UNAVAILABLE_VARIABLES, run_eda
from extraction.extractor import SkillExtractor


@pytest.fixture
def sample_jobs_df():
    return pd.DataFrame([
        {
            "ID": 1,
            "Query": "Data Scientist",
            "Job Title": "Senior Data Scientist",
            "Description": "Looking for strong Python and SQL skills with AWS knowledge.",
            "query_clean": "data scientist",
            "job_title_clean": "Senior Data Scientist",
            "description_clean": "Looking for strong Python and SQL skills with AWS knowledge.",
        },
        {
            "ID": 2,
            "Query": "Data Scientist",
            "Job Title": "Junior Python Developer",
            "Description": "Requires Python, Django, and Docker experience.",
            "query_clean": "data scientist",
            "job_title_clean": "Junior Python Developer",
            "description_clean": "Requires Python, Django, and Docker experience.",
        },
        {
            "ID": 3,
            "Query": "Cloud Architect",
            "Job Title": "Cloud Architect",
            "Description": "Cloud engineering with AWS, Kubernetes, and Terraform.",
            "query_clean": "cloud architect",
            "job_title_clean": "Cloud Architect",
            "description_clean": "Cloud engineering with AWS, Kubernetes, and Terraform.",
        },
    ])


def test_eda_overview_and_missingness(sample_jobs_df):
    eda = DatasetEDA(sample_jobs_df)
    results = eda.analyze()

    assert results["total_jobs"] == 3
    assert results["overview"]["row_count"] == 3
    assert results["overview"]["column_count"] == 7

    missing = results["missing_values"]
    assert "description_clean" in missing
    assert missing["description_clean"]["total_missing"] == 0
    assert missing["description_clean"]["missing_percentage"] == 0.0


def test_eda_role_and_title_distribution(sample_jobs_df):
    eda = DatasetEDA(sample_jobs_df)
    results = eda.analyze()

    roles = {r["role"]: r["count"] for r in results["role_distribution"]}
    assert roles["data scientist"] == 2
    assert roles["cloud architect"] == 1

    titles = {t["job_title"]: t["count"] for t in results["top_job_titles"]}
    assert "Senior Data Scientist" in titles
    assert "Cloud Architect" in titles


def test_eda_skills_extraction_and_categories(sample_jobs_df):
    eda = DatasetEDA(sample_jobs_df)
    results = eda.analyze()
    skills = results["skills_analysis"]

    assert skills["jobs_with_at_least_one_skill"] == 3
    assert skills["jobs_with_at_least_one_skill_pct"] == 100.0

    skill_counts = {s["skill"]: s["postings_count"] for s in skills["top_skills"]}
    # Python is in jobs 1 and 2
    assert skill_counts["Python"] == 2
    # AWS is in jobs 1 and 3
    assert skill_counts["AWS"] == 2
    # SQL is in job 1
    assert skill_counts["SQL"] == 1

    category_counts = {c["category"]: c["mentions"] for c in skills["category_distribution"]}
    assert "Programming Languages" in category_counts
    assert "Cloud" in category_counts


def test_unavailable_variables_compliance(sample_jobs_df):
    eda = DatasetEDA(sample_jobs_df)
    results = eda.analyze()
    unavailable = {u["field_name"]: u for u in results["unavailable_variables"]}

    # Must include Location, Company, Salary, Experience per Rules.md
    for field in ["Location", "Company", "Salary", "Experience", "Posting Date"]:
        assert field in unavailable
        assert unavailable[field]["status"] == "unavailable"
        assert unavailable[field]["available_count"] == 0
        assert unavailable[field]["coverage_percentage"] == 0.0


def test_eda_export_json_and_markdown(sample_jobs_df, tmp_path):
    csv_file = tmp_path / "sample_jobs.csv"
    json_file = tmp_path / "summary.json"
    report_file = tmp_path / "report.md"

    sample_jobs_df.to_csv(csv_file, index=False)

    results = run_eda(csv_file, json_file, report_file)

    assert json_file.exists()
    assert report_file.exists()

    with open(json_file, "r", encoding="utf-8") as f:
        data = json.load(f)
    assert data["total_jobs"] == 3

    content = report_file.read_text(encoding="utf-8")
    assert "# Exploratory Data Analysis (EDA) Report" in content
    assert "Python" in content
    assert "Executive Summary" in content


def test_empty_dataframe_handling():
    empty_df = pd.DataFrame(columns=["ID", "Query", "Job Title", "Description"])
    eda = DatasetEDA(empty_df)
    results = eda.analyze()

    assert results["total_jobs"] == 0
    assert results["role_distribution"] == []
    assert results["skills_analysis"]["unique_skills_extracted"] == 0
