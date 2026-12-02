"""Unit tests for Phase 2 — Role-based Job Clustering and Skill Profiling."""

import json
from pathlib import Path
import pytest
import pandas as pd

from analysis.role_clustering import RoleClusterer, run_role_analysis


@pytest.fixture
def mock_jobs_df():
    descriptions = [
        "Seeking Python and Machine Learning engineer with experience in deep learning, PyTorch, and SQL data pipelines.",
        "Data Scientist needed to build predictive analytics models using Python, R, Statistics, and Scikit-learn.",
        "Full-Stack Web Developer proficient in React, JavaScript, Node.js, HTML, CSS, and REST API design.",
        "Frontend React engineer building responsive UI web applications using TypeScript and Redux.",
        "DevOps Engineer skilled in AWS cloud infrastructure, Docker containerization, Kubernetes, and CI/CD pipelines.",
        "Cloud Architect to design Azure and GCP cloud infrastructure, Terraform, and Docker services.",
        "Backend Java engineer with Spring Boot, Microservices, Hibernate, and Oracle database experience.",
        "Software Engineer building enterprise services with C# .NET, SQL Server, and backend architectures.",
        "QA Automation Engineer to build automated regression suites using Selenium, TestNG, and Python testing.",
        "Quality Assurance specialist analyzing test defects, manual testing, regression testing, and Jira.",
        "Cybersecurity analyst managing firewall security, network defense, Linux administration, and intrusion detection.",
        "Information Security specialist focused on zero-trust architectures, pen-testing, and security compliance.",
    ]
    return pd.DataFrame([
        {"ID": f"job_{i}", "Job Title": "Software Engineer", "Description": desc, "description_clean": desc}
        for i, desc in enumerate(descriptions)
    ])


def test_role_clusterer_initialization(mock_jobs_df):
    clusterer = RoleClusterer(mock_jobs_df, sample_size=12, random_state=42)
    assert len(clusterer.df) == 12
    assert "text" in clusterer.df.columns


def test_role_clusterer_fit(mock_jobs_df):
    clusterer = RoleClusterer(mock_jobs_df, sample_size=12, random_state=42)
    res = clusterer.fit_clusters(k=4)

    assert "roles" in res
    assert len(res["roles"]) == 4
    for r in res["roles"]:
        assert "id" in r
        assert "name" in r
        assert "slug" in r
        assert "must_have_skills" in r
        assert "nice_to_have_skills" in r
        assert "top_terms" in r


def test_run_role_analysis(tmp_path, mock_jobs_df):
    csv_path = tmp_path / "mock_jobs.csv"
    out_json = tmp_path / "roles.json"
    mock_jobs_df.to_csv(csv_path, index=False)

    payload = run_role_analysis(csv_path, out_json, k=4)

    assert out_json.exists()
    assert "roles" in payload
    assert len(payload["roles"]) == 4
