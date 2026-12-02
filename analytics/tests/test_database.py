"""Unit tests for Phase 9 — Relational Database / Storage Data Mart."""

import sqlite3
import pytest
from pathlib import Path
from database.db_loader import (
    init_database,
    load_skills,
    load_survey,
    load_analytics_and_gaps,
    load_sample_jobs,
)


@pytest.fixture
def test_db_path(tmp_path):
    return tmp_path / "test_skillgap.db"


def test_init_database(test_db_path):
    conn = init_database(test_db_path)
    cursor = conn.cursor()

    # Verify tables created
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table'")
    tables = {row[0] for row in cursor.fetchall()}
    expected_tables = {
        "skills",
        "jobs",
        "job_skills",
        "survey_respondents",
        "respondent_skills",
        "analysis_runs",
        "skill_demand_results",
        "skill_gap_results",
    }
    assert expected_tables.issubset(tables)

    # Verify indexes created
    cursor.execute("SELECT name FROM sqlite_master WHERE type='index'")
    indexes = {row[0] for row in cursor.fetchall()}
    assert "idx_jobs_query" in indexes
    assert "idx_skills_category" in indexes
    assert "idx_demand_rank" in indexes
    assert "idx_gap_priority" in indexes
    conn.close()


def test_load_skills(test_db_path):
    conn = init_database(test_db_path)
    name_to_id = load_skills(conn)

    assert len(name_to_id) > 0
    assert "Python" in name_to_id
    assert "SQL" in name_to_id

    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM skills")
    assert cursor.fetchone()[0] == len(name_to_id)

    cursor.execute("SELECT normalized_name, category FROM skills WHERE name='Python'")
    row = cursor.fetchone()
    assert row[0] == "python"
    assert row[1] == "Programming Languages"
    conn.close()


def test_load_survey(test_db_path):
    conn = init_database(test_db_path)
    name_to_id = load_skills(conn)
    count = load_survey(conn, name_to_id)

    assert count > 0
    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM survey_respondents")
    assert cursor.fetchone()[0] == count

    cursor.execute("SELECT COUNT(*) FROM respondent_skills")
    respondent_skills_count = cursor.fetchone()[0]
    assert respondent_skills_count > 0
    conn.close()


def test_load_analytics_and_gaps(test_db_path):
    conn = init_database(test_db_path)
    load_analytics_and_gaps(conn)

    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM analysis_runs")
    assert cursor.fetchone()[0] >= 1

    cursor.execute("SELECT COUNT(*) FROM skill_demand_results")
    assert cursor.fetchone()[0] > 0

    cursor.execute("SELECT COUNT(*) FROM skill_gap_results")
    assert cursor.fetchone()[0] > 0
    conn.close()


def test_load_sample_jobs(test_db_path):
    conn = init_database(test_db_path)
    load_sample_jobs(conn, limit=10)

    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM jobs")
    job_count = cursor.fetchone()[0]
    assert job_count == 10
    conn.close()
