"""Phase 9 Database Exporter — IT Skill Demand and Skill Gap Analysis Platform.

Exports all relational tables from skillgap.db into CSV files in
data/processed/database_exports/ for direct examiner review, Excel inspection,
and academic thesis appendices.
"""

from __future__ import annotations

import csv
import logging
import sqlite3
from pathlib import Path

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
LOGGER = logging.getLogger(__name__)

ROOT_DIR = Path(__file__).resolve().parents[3]
DB_PATH = ROOT_DIR / "data" / "processed" / "skillgap.db"
EXPORT_DIR = ROOT_DIR / "data" / "processed" / "database_exports"


def export_all_tables(db_path: Path = DB_PATH, export_dir: Path = EXPORT_DIR) -> dict[str, int]:
    """Export every SQLite table to a distinct CSV file."""
    if not db_path.exists():
        LOGGER.error("Database not found at %s. Please run db_loader.py first.", db_path)
        return {}

    export_dir.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()

    # Get list of user tables
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';")
    tables = [row[0] for row in cursor.fetchall()]

    exported_counts: dict[str, int] = {}

    for table in tables:
        csv_file = export_dir / f"{table}.csv"
        cursor.execute(f"SELECT * FROM {table}")
        columns = [desc[0] for desc in cursor.description]
        rows = cursor.fetchall()

        with open(csv_file, "w", newline="", encoding="utf-8") as f:
            writer = csv.writer(f)
            writer.writerow(columns)
            writer.writerows(rows)

        exported_counts[table] = len(rows)
        LOGGER.info("Exported %-25s -> %5d rows to %s", table, len(rows), csv_file.name)

    conn.close()
    LOGGER.info("Successfully exported %d tables to %s", len(tables), export_dir)
    return exported_counts


if __name__ == "__main__":
    export_all_tables()
