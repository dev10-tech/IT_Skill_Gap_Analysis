import json
from pathlib import Path

import pandas as pd
import pytest

from analysis.association import AssociationRuleMiner
from analysis.conditional import ConditionalAnalyzer
from analysis.frequency import FrequencyAnalyzer
from analysis.advanced_pipeline import run_advanced_analytics


@pytest.fixture
def sample_corpus():
    return pd.DataFrame([
        {
            "ID": 1,
            "Query": "Data Scientist",
            "Job Title": "Senior Data Scientist",
            "query_clean": "data scientist",
            "description_clean": "Requires Python, Machine Learning, SQL, and Statistics expertise.",
        },
        {
            "ID": 2,
            "Query": "Data Scientist",
            "Job Title": "ML Engineer",
            "query_clean": "data scientist",
            "description_clean": "Looking for Python, Machine Learning, and Deep Learning skills.",
        },
        {
            "ID": 3,
            "Query": "Full Stack Developer",
            "Job Title": "Full Stack Java Developer",
            "query_clean": "full stack developer",
            "description_clean": "Java, Spring Boot, SQL, and React experience needed.",
        },
        {
            "ID": 4,
            "Query": "Full Stack Developer",
            "Job Title": "Backend Developer",
            "query_clean": "full stack developer",
            "description_clean": "Java, Spring Boot, and Docker microservices with SQL databases.",
        },
        {
            "ID": 5,
            "Query": "Cloud Architect",
            "Job Title": "Cloud Architect",
            "query_clean": "cloud architect",
            "description_clean": "AWS, Docker, Kubernetes, and Python cloud automation.",
        },
    ])


def test_frequency_analyzer_overall_and_categories(sample_corpus):
    analyzer = FrequencyAnalyzer(sample_corpus)
    res = analyzer.analyze()

    assert res["total_jobs"] == 5
    assert res["unique_skills_identified"] > 0

    top_skills_map = {s["skill"]: s["postings_count"] for s in res["top_skills"]}
    # Python is in jobs 1, 2, 5 -> 3 postings
    assert top_skills_map["Python"] == 3
    # SQL is in jobs 1, 3, 4 -> 3 postings
    assert top_skills_map["SQL"] == 3
    # Java is in jobs 3, 4 -> 2 postings
    assert top_skills_map["Java"] == 2

    # Category rankings
    cats = {c["category"]: c["total_mentions"] for c in res["category_rankings"]}
    assert "Programming Languages" in cats
    assert "Databases" in cats


def test_frequency_analyzer_role_wise_and_affinity(sample_corpus):
    analyzer = FrequencyAnalyzer(sample_corpus)
    res = analyzer.analyze()

    role_skills = res["role_wise_skills"]
    assert "data scientist" in role_skills
    assert "full stack developer" in role_skills

    ds_skills = {s["skill"]: s["affinity_index"] for s in role_skills["data scientist"]["top_skills"]}
    # Machine Learning is present in 2/2 data scientist jobs (100%), overall 2/5 jobs (40%) -> affinity = 2.5
    assert ds_skills["Machine Learning"] == 2.5


def test_association_rule_mining(sample_corpus):
    # Use min_support 0.2 (at least 1 job out of 5)
    miner = AssociationRuleMiner(sample_corpus, min_support=0.2, min_confidence=0.5, min_lift=1.0)
    res = miner.mine_rules()

    assert res["total_transactions"] == 5
    assert res["frequent_itemsets_count"] > 0
    assert len(res["pairwise_cooccurrence"]) > 0

    # Verify rule structure
    if res["top_rules"]:
        r = res["top_rules"][0]
        assert "rule" in r
        assert "support" in r
        assert "confidence" in r
        assert "lift" in r
        assert r["lift"] >= 1.0


def test_conditional_analyzer_unavailable_defaults(sample_corpus):
    # sample_corpus lacks salary, location, and dates
    analyzer = ConditionalAnalyzer(sample_corpus)

    sal = analyzer.analyze_salary()
    assert sal["status"] == "unavailable"
    assert sal["observations_count"] == 0

    corr = analyzer.analyze_correlations()
    assert corr["status"] == "unavailable"

    trends = analyzer.analyze_trends()
    assert trends["status"] == "unavailable"


def test_conditional_analyzer_with_valid_data():
    df = pd.DataFrame({
        "salary": [80000, 95000, 120000, 140000, 160000, 180000],
        "experience": [1, 2, 4, 6, 8, 10],
        "location": ["NYC", "SF", "NYC", "Austin", "SF", "Austin"],
        "posting_date": [
            "2026-01-10", "2026-01-15", "2026-02-01", "2026-02-14", "2026-03-01", "2026-03-20"
        ],
    })

    analyzer = ConditionalAnalyzer(df)

    sal = analyzer.analyze_salary()
    assert sal["status"] == "available"
    assert sal["observations_count"] == 6
    assert sal["distribution"]["median"] == 130000.0

    corr = analyzer.analyze_correlations()
    assert corr["status"] == "available"
    assert corr["relationships"][0]["pearson_r"] > 0.9  # Strong positive exp-salary correlation

    trends = analyzer.analyze_trends()
    assert trends["status"] == "available"
    assert len(trends["monthly_demand"]) == 3


def test_advanced_pipeline_execution(sample_corpus, tmp_path):
    csv_file = tmp_path / "test_jobs.csv"
    json_file = tmp_path / "test_adv.json"
    rep_file = tmp_path / "test_adv.md"

    sample_corpus.to_csv(csv_file, index=False)

    res = run_advanced_analytics(
        csv_file,
        json_file,
        rep_file,
        min_support=0.2,
        min_confidence=0.5,
        min_lift=1.0,
    )

    assert json_file.exists()
    assert rep_file.exists()

    with open(json_file, "r", encoding="utf-8") as f:
        data = json.load(f)

    assert data["dataset_rows"] == 5
    assert "frequency_analysis" in data
    assert "association_rules" in data

    md = rep_file.read_text(encoding="utf-8")
    assert "# Advanced Analytics Research Report (Phase 6)" in md
    assert "Top Technical Skills Demand" in md
