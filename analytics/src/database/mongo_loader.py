"""MongoDB Atlas / Local MongoDB Migration Loader — IT Skill Demand & Skill Gap Analysis.

Migrates all relational tables from data/processed/skillgap.db into MongoDB collections
so the full dataset can be explored in MongoDB Compass and queried via pymongo.

Usage:
    python analytics/src/database/mongo_loader.py --uri "mongodb+srv://<user>:<pass>@cluster.mongodb.net/"
    # OR set MONGO_URI in .env / environment variable and run:
    python analytics/src/database/mongo_loader.py
"""

from __future__ import annotations

import argparse
import json
import logging
import os
import sqlite3
from pathlib import Path
from typing import Any

from pymongo import ASCENDING, DESCENDING, MongoClient
import certifi

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
LOGGER = logging.getLogger("MongoLoader")

ROOT_DIR = Path(__file__).resolve().parents[3]
SQLITE_DB_PATH = ROOT_DIR / "data" / "processed" / "skillgap.db"
ENV_PATH = ROOT_DIR / ".env"

TABLES_TO_MIGRATE = [
    "skills",
    "jobs",
    "survey_respondents",
    "respondent_skills",
    "analysis_runs",
    "skill_demand_results",
    "skill_gap_results",
    "job_roles",
    "role_skill_demand",
]


def load_env_file(env_path: Path = ENV_PATH) -> None:
    """Load key=value pairs from .env into os.environ if not already set."""
    if not env_path.exists():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


def _normalize_document(table: str, row: dict[str, Any]) -> dict[str, Any]:
    """Convert SQLite row dict into a clean MongoDB document."""
    doc = dict(row)
    # Parse JSON array/object text fields into native MongoDB arrays/dicts
    if table == "skills" and isinstance(doc.get("aliases"), str):
        try:
            doc["aliases"] = json.loads(doc["aliases"])
        except json.JSONDecodeError:
            pass
        doc["active"] = bool(doc.get("active", 1))
    elif table == "job_roles" and isinstance(doc.get("top_terms"), str):
        try:
            doc["top_terms"] = json.loads(doc["top_terms"])
        except json.JSONDecodeError:
            pass
    elif table == "analysis_runs" and isinstance(doc.get("parameters_json"), str):
        try:
            doc["parameters"] = json.loads(doc.pop("parameters_json"))
        except json.JSONDecodeError:
            pass
    return doc


def migrate_sqlite_to_mongo(
    mongo_uri: str,
    db_name: str = "skillgap",
    sqlite_path: Path = SQLITE_DB_PATH,
    drop_existing: bool = True,
) -> dict[str, int]:
    """Migrate all SQLite tables into MongoDB collections and create indexes."""
    if not sqlite_path.exists():
        raise FileNotFoundError(f"SQLite database not found at {sqlite_path}")

    LOGGER.info("Connecting to MongoDB...")
    client_kwargs: dict[str, Any] = {"serverSelectionTimeoutMS": 10000}
    if mongo_uri.startswith("mongodb+srv://"):
        client_kwargs["tlsCAFile"] = certifi.where()
    client = MongoClient(mongo_uri, **client_kwargs)
    # Verify connection immediately
    client.admin.command("ping")
    LOGGER.info("Connected to MongoDB successfully!")

    mongo_db = client[db_name]
    sqlite_conn = sqlite3.connect(sqlite_path)
    sqlite_conn.row_factory = sqlite3.Row

    counts: dict[str, int] = {}
    try:
        for table in TABLES_TO_MIGRATE:
            rows = sqlite_conn.execute(f"SELECT * FROM {table}").fetchall()
            docs = [_normalize_document(table, dict(r)) for r in rows]

            collection = mongo_db[table]
            if drop_existing:
                collection.drop()

            if docs:
                collection.insert_many(docs, ordered=False)
            counts[table] = len(docs)
            LOGGER.info("Migrated %-22s -> %d documents", table, len(docs))

        # Create useful indexes for fast queries & Compass browsing
        mongo_db["skills"].create_index([("name", ASCENDING)], unique=True)
        mongo_db["skills"].create_index([("category", ASCENDING)])
        mongo_db["jobs"].create_index([("query", ASCENDING)])
        mongo_db["skill_demand_results"].create_index([("rank", ASCENDING)])
        mongo_db["skill_gap_results"].create_index([("priority_score", DESCENDING)])
        mongo_db["job_roles"].create_index([("slug", ASCENDING)], unique=True)
        mongo_db["role_skill_demand"].create_index([("role_id", ASCENDING)])
        LOGGER.info("Created MongoDB indexes in database '%s'.", db_name)
    finally:
        sqlite_conn.close()
        client.close()

    return counts


def main() -> None:
    load_env_file()
    parser = argparse.ArgumentParser(description="Migrate skillgap.db to MongoDB / MongoDB Atlas")
    parser.add_argument("--uri", default=os.environ.get("MONGO_URI", ""), help="MongoDB connection URI")
    parser.add_argument("--db", default=os.environ.get("MONGO_DB_NAME", "skillgap"), help="Target MongoDB database name")
    args = parser.parse_args()

    if not args.uri:
        raise SystemExit(
            "ERROR: MONGO_URI not provided. Pass --uri 'mongodb+srv://...' or set MONGO_URI in .env"
        )

    counts = migrate_sqlite_to_mongo(args.uri, db_name=args.db)
    total = sum(counts.values())
    LOGGER.info("Migration complete! Total documents uploaded to '%s': %d", args.db, total)


if __name__ == "__main__":
    main()
