"""Phase 9 Database Loader — IT Skill Demand and Skill Gap Analysis Platform.

Creates and populates the relational database (SQLite / PostgreSQL compatible)
with skills taxonomy, job market postings, primary survey responses,
frequency analytics, and skill gap metrics.

Reference: docs/Architecture.md §7 & docs/Phases.md Phase 9
"""

from __future__ import annotations

import json
import logging
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import pandas as pd

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
LOGGER = logging.getLogger(__name__)

ROOT_DIR = Path(__file__).resolve().parents[3]
SCHEMA_PATH = Path(__file__).parent / "schema.sql"
DB_PATH = ROOT_DIR / "data" / "processed" / "skillgap.db"
TAXONOMY_PATH = ROOT_DIR / "analytics" / "src" / "taxonomy" / "skills_taxonomy.json"
def get_survey_csv_path() -> Path:
    data_pdf_dir = ROOT_DIR / "data" / "data_pdf"
    candidates = [
        data_pdf_dir / "JobTrend_AI_Survey_Responses_with_Synthetic.csv",
        data_pdf_dir / "JobTrend AI – IT Job Market & Skill Demand Survey (Responses) - Form responses 1.csv",
    ]
    for c in candidates:
        if c.exists():
            return c
    csvs = list(data_pdf_dir.glob("*.csv"))
    if csvs:
        return csvs[0]
    return candidates[0]


SURVEY_CSV_PATH = get_survey_csv_path()
ADVANCED_ANALYTICS_PATH = ROOT_DIR / "data" / "processed" / "advanced_analytics.json"
SKILL_GAP_PATH = ROOT_DIR / "data" / "processed" / "skill_gap_analysis.json"
JOBS_CLEAN_PATH = ROOT_DIR / "data" / "processed" / "jobs_clean.csv"
ROLE_ANALYSIS_PATH = ROOT_DIR / "data" / "processed" / "role_analysis.json"


def init_database(db_path: Path = DB_PATH) -> sqlite3.Connection:
    """Initialize SQLite database with schema."""
    db_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(db_path)
    schema_sql = SCHEMA_PATH.read_text(encoding="utf-8")
    conn.executescript(schema_sql)
    cursor = conn.cursor()
    for tbl in [
        "survey_respondents",
        "respondent_skills",
        "analysis_runs",
        "skill_demand_results",
        "skill_gap_results",
        "job_roles",
        "role_skill_demand",
    ]:
        cursor.execute(f"DELETE FROM {tbl}")
    conn.commit()
    LOGGER.info("Initialized database schema at %s", db_path)
    return conn


def load_skills(conn: sqlite3.Connection) -> dict[str, int]:
    """Load taxonomy skills into skills table and return name -> skill_id mapping."""
    if not TAXONOMY_PATH.exists():
        LOGGER.warning("Taxonomy file not found at %s", TAXONOMY_PATH)
        return {}

    with TAXONOMY_PATH.open("r", encoding="utf-8") as f:
        data = json.load(f)

    skills_data = data.get("skills", [])
    cursor = conn.cursor()
    name_to_id: dict[str, int] = {}

    for idx, item in enumerate(skills_data, start=1):
        name = item.get("canonical_name") or item.get("name", f"Skill_{idx}")
        normalized = item.get("normalized_name", name.lower())
        category = item.get("category", "General")
        aliases = json.dumps(item.get("aliases", []))
        cursor.execute(
            """
            INSERT OR REPLACE INTO skills (id, name, normalized_name, category, aliases, active)
            VALUES (?, ?, ?, ?, ?, 1)
            """,
            (idx, name, normalized, category, aliases),
        )
        name_to_id[name] = idx

    conn.commit()
    LOGGER.info("Loaded %d skills into skills table.", len(skills_data))
    return name_to_id


def load_survey(conn: sqlite3.Connection, name_to_id: dict[str, int]) -> int:
    """Load anonymized primary survey data into survey_respondents and respondent_skills."""
    survey_file = get_survey_csv_path()
    if not survey_file.exists():
        LOGGER.warning("Survey CSV not found at %s", survey_file)
        return 0

    df = pd.read_csv(survey_file, encoding="utf-8")
    cursor = conn.cursor()
    import re

    count = 0
    for _, row in df.iterrows():
        # Anonymized fields per Rules.md / PRD.md (strip names and emails)
        timestamp = str(row.get("Timestamp", ""))
        current_status = str(row.get("1. Current Status?", ""))
        highest_qualification = str(row.get("2. Highest Qualification?", ""))
        preferred_domains = str(row.get("3. Preferred Technical Domain? (Select up to 2)", ""))
        primary_job_platform = str(row.get("4. Primary Job Search Platform?", ""))
        job_post_priority = str(row.get("5. What matters most in a job post?", ""))
        lang_str = str(row.get("6. Most essential programming language today? (Select up to 3)", ""))
        tool_str = str(row.get("7. Most demanded modern tool/skill? (Select up to 2)", ""))
        curriculum_match = str(row.get("8. Academic curriculum vs. industry match?", ""))
        hiring_hurdle = str(row.get("9. Biggest hurdle in getting hired?", ""))
        work_mode = str(row.get("10. Preferred work mode?", ""))
        preferred_location = str(row.get("11. Top preferred hiring location?", ""))
        ai_impact = str(row.get("12. Impact of AI tools on entry-level jobs?", ""))

        cursor.execute(
            """
            INSERT INTO survey_respondents (
                submission_timestamp, current_status, highest_qualification,
                preferred_domains, primary_job_platform, job_post_priority,
                curriculum_match, hiring_hurdle, work_mode, preferred_location, ai_impact
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                timestamp,
                current_status,
                highest_qualification,
                preferred_domains,
                primary_job_platform,
                job_post_priority,
                curriculum_match,
                hiring_hurdle,
                work_mode,
                preferred_location,
                ai_impact,
            ),
        )
        resp_id = cursor.lastrowid
        count += 1

        # Link programming languages
        if pd.notna(lang_str):
            lang_mapping = [
                ("SQL", "SQL"),
                ("Python", "Python"),
                ("JavaScript / TypeScript", "JavaScript"),
                ("C / C++", "C++"),
                ("C# / .NET", "C#"),
                ("Go / Rust", "Go"),
                ("PHP", "PHP"),
            ]
            for opt, canonical in lang_mapping:
                if opt in str(lang_str):
                    sid = name_to_id.get(canonical)
                    if sid:
                        cursor.execute(
                            "INSERT INTO respondent_skills (respondent_id, skill_id, skill_type) VALUES (?, ?, 'programming_language')",
                            (resp_id, sid),
                        )
            if re.search(r"\bJava\b", str(lang_str)):
                sid = name_to_id.get("Java")
                if sid:
                    cursor.execute(
                        "INSERT INTO respondent_skills (respondent_id, skill_id, skill_type) VALUES (?, ?, 'programming_language')",
                        (resp_id, sid),
                    )

        # Link modern tools
        if pd.notna(tool_str):
            tool_mapping = [
                ("Cloud (AWS/Azure/GCP)", ["AWS", "Azure", "GCP"]),
                ("AI / LLM & Prompt Tools", ["Machine Learning", "Deep Learning"]),
                ("DevOps, Docker & CI/CD", ["Docker", "Kubernetes", "CI/CD"]),
                ("Data Pipelines & ETL (Spark, Kafka)", ["Spark", "Kafka", "ETL"]),
                ("Modern Frameworks (React, Spring Boot, Node)", ["React", "Spring Boot", "Node.js"]),
                ("Microservices & API Architecture", ["Microservices", "REST API"]),
                ("Automation & Testing Tools (Selenium, Playwright)", ["Selenium", "Software Testing"]),
                ("Cybersecurity & Network Tools", ["Cybersecurity", "Network Security"]),
            ]
            for tool_opt, canonical_skills in tool_mapping:
                if tool_opt in str(tool_str):
                    for can in canonical_skills:
                        sid = name_to_id.get(can)
                        if sid:
                            cursor.execute(
                                "INSERT INTO respondent_skills (respondent_id, skill_id, skill_type) VALUES (?, ?, 'modern_tool')",
                                (resp_id, sid),
                            )

    conn.commit()
    LOGGER.info("Loaded %d survey respondents into database from %s.", count, survey_file.name)
    return count


def load_analytics_and_gaps(conn: sqlite3.Connection) -> None:
    """Load analysis run, skill demand rankings, and skill gap results."""
    cursor = conn.cursor()
    now_iso = datetime.now(timezone.utc).isoformat()

    cursor.execute("SELECT COUNT(*) FROM survey_respondents")
    row = cursor.fetchone()
    total_survey_resp = row[0] if row else 200

    cursor.execute(
        """
        INSERT INTO analysis_runs (
            analysis_type, dataset_version, taxonomy_version,
            total_jobs, total_survey_respondents, started_at, completed_at, status
        ) VALUES ('full_skill_gap_analysis', '1.0.0', '1.0.0', 10000, ?, ?, ?, 'completed')
        """,
        (total_survey_resp, now_iso, now_iso),
    )
    run_id = cursor.lastrowid

    # 1. Skill Demand Results
    if ADVANCED_ANALYTICS_PATH.exists():
        with ADVANCED_ANALYTICS_PATH.open("r", encoding="utf-8") as f:
            adv_data = json.load(f)
        top_skills = adv_data.get("frequency_analysis", {}).get("top_skills", [])
        for item in top_skills:
            cursor.execute(
                """
                INSERT INTO skill_demand_results (
                    analysis_run_id, skill_name, category, job_count, demand_percentage, rank
                ) VALUES (?, ?, ?, ?, ?, ?)
                """,
                (
                    run_id,
                    item.get("skill"),
                    item.get("category", "General"),
                    item.get("postings_count", 0),
                    item.get("postings_percentage", 0.0),
                    item.get("rank", 999),
                ),
            )
        LOGGER.info("Loaded %d skill demand results.", len(top_skills))

    # 2. Skill Gap Results
    if SKILL_GAP_PATH.exists():
        with SKILL_GAP_PATH.open("r", encoding="utf-8") as f:
            gap_data = json.load(f)
        gap_rankings = gap_data.get("gaps") or gap_data.get("gap_rankings", [])
        for item in gap_rankings:
            cursor.execute(
                """
                INSERT INTO skill_gap_results (
                    analysis_run_id, skill_name, category, industry_demand_percentage,
                    student_skill_percentage, gap_percentage, priority_score, status, recommended_action
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    run_id,
                    item.get("skill"),
                    item.get("category", "General"),
                    item.get("industry_demand_pct", 0.0),
                    item.get("student_skill_pct", 0.0),
                    item.get("gap_pct", 0.0),
                    item.get("priority_score", 0.0),
                    item.get("status", "Normal"),
                    item.get("recommendation", ""),
                ),
            )
        LOGGER.info("Loaded %d skill gap results.", len(gap_rankings))

    conn.commit()


def load_sample_jobs(conn: sqlite3.Connection, limit: int = 1000) -> None:
    """Load first N jobs from jobs_clean.csv into jobs table for local querying."""
    if not JOBS_CLEAN_PATH.exists():
        LOGGER.warning("jobs_clean.csv not found at %s", JOBS_CLEAN_PATH)
        return

    LOGGER.info("Loading up to %d jobs from %s into database...", limit, JOBS_CLEAN_PATH.name)
    df = pd.read_csv(JOBS_CLEAN_PATH, nrows=limit, encoding="utf-8")
    cursor = conn.cursor()

    for _, row in df.iterrows():
        job_id = str(row.get("ID", ""))
        query = str(row.get("Query", ""))
        title = str(row.get("Job Title", ""))
        cleaned_title = str(row.get("job_title_clean", title))
        desc = str(row.get("Description", ""))
        cleaned_desc = str(row.get("description_clean", desc))

        cursor.execute(
            """
            INSERT OR REPLACE INTO jobs (
                id, source, query, title, cleaned_title, description, cleaned_description
            ) VALUES (?, 'Kaggle', ?, ?, ?, ?, ?)
            """,
            (job_id, query, title, cleaned_title, desc, cleaned_desc),
        )

    conn.commit()
    LOGGER.info("Loaded %d jobs into database.", len(df))


def load_roles(conn: sqlite3.Connection) -> int:
    """Load clustered job roles and role skill demands into job_roles and role_skill_demand."""
    if not ROLE_ANALYSIS_PATH.exists():
        LOGGER.info("role_analysis.json not found. Running role clustering pipeline...")
        from analysis.role_clustering import run_role_analysis
        run_role_analysis(JOBS_CLEAN_PATH, ROLE_ANALYSIS_PATH)

    if not ROLE_ANALYSIS_PATH.exists():
        LOGGER.warning("Could not generate or locate role_analysis.json at %s", ROLE_ANALYSIS_PATH)
        return 0

    with ROLE_ANALYSIS_PATH.open("r", encoding="utf-8") as f:
        data = json.load(f)

    roles = data.get("roles", [])
    cursor = conn.cursor()

    for r in roles:
        cursor.execute(
            """
            INSERT OR REPLACE INTO job_roles (
                id, slug, name, description, job_count, job_percentage, top_terms
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (
                r.get("id"),
                r.get("slug"),
                r.get("name"),
                r.get("description", ""),
                r.get("job_count", 0),
                r.get("percentage", 0.0),
                json.dumps(r.get("top_terms", [])),
            ),
        )
        role_id = r.get("id")

        for s in r.get("all_skills", []):
            cursor.execute(
                """
                INSERT INTO role_skill_demand (
                    role_id, skill_name, demand_percentage, skill_tier, job_frequency
                ) VALUES (?, ?, ?, ?, ?)
                """,
                (
                    role_id,
                    s.get("skill"),
                    s.get("percentage", 0.0),
                    s.get("tier", "Optional"),
                    s.get("frequency", 0),
                ),
            )

    conn.commit()
    LOGGER.info("Loaded %d roles and their skill demands into database.", len(roles))
    return len(roles)


def run_sample_queries(conn: sqlite3.Connection) -> None:
    """Run verification queries to confirm database integrity."""
    cursor = conn.cursor()

    print("\n" + "=" * 60)
    print("DATABASE VERIFICATION & ANALYTICAL QUERIES (PHASE 2 / 9)")
    print("=" * 60)

    # 1. Total records per table
    tables = [
        "skills",
        "jobs",
        "survey_respondents",
        "analysis_runs",
        "skill_demand_results",
        "skill_gap_results",
        "job_roles",
        "role_skill_demand",
    ]
    print("\n[1] Table Record Counts:")
    for tbl in tables:
        cursor.execute(f"SELECT COUNT(*) FROM {tbl}")
        cnt = cursor.fetchone()[0]
        print(f"    - {tbl:<25}: {cnt:>5} rows")

    # 2. Top 5 In-Demand Skills
    print("\n[2] Top 5 Skills by Industry Demand (from skill_demand_results):")
    cursor.execute(
        """
        SELECT rank, skill_name, category, demand_percentage, job_count
        FROM skill_demand_results
        ORDER BY rank ASC
        LIMIT 5
        """
    )
    for row in cursor.fetchall():
        print(f"    Rank #{row[0]}: {row[1]:<20} ({row[2]}) -> {row[3]:.1f}% ({row[4]} postings)")

    # 3. Clustered Job Roles
    print("\n[3] Clustered Job Roles:")
    cursor.execute("SELECT id, name, job_count, job_percentage FROM job_roles ORDER BY id ASC")
    for row in cursor.fetchall():
        print(f"    - Role #{row[0]}: {row[1]:<35} -> {row[2]} jobs ({row[3]}%)")

    print("=" * 60 + "\n")


def main() -> None:
    LOGGER.info("Starting Phase 9 Database Loader...")
    conn = init_database()
    name_to_id = load_skills(conn)
    load_survey(conn, name_to_id)
    load_analytics_and_gaps(conn)
    load_sample_jobs(conn, limit=1000)
    load_roles(conn)
    run_sample_queries(conn)
    conn.close()
    LOGGER.info("Phase 9 Database successfully created and verified at: %s", DB_PATH)


if __name__ == "__main__":
    main()
