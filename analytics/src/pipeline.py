"""Reproducible Phase 2 pipeline for the baseline public jobs dataset."""

from __future__ import annotations

import argparse
import json
import logging
from datetime import datetime, timezone
from pathlib import Path

import pandas as pd

from cleaning.text_cleaning import clean_description, clean_job_title, normalize_query
from ingestion.loader import load_jobs_dataset
from validation import remove_exact_duplicates, validate_jobs


LOGGER = logging.getLogger(__name__)


def clean_jobs(dataframe: pd.DataFrame) -> pd.DataFrame:
    """Add conservative cleaned fields while retaining every original source column."""
    cleaned = dataframe.copy()
    cleaned["description_raw"] = cleaned["Description"]
    cleaned["query_clean"] = cleaned["Query"].map(normalize_query)
    cleaned["job_title_clean"] = cleaned["Job Title"].map(clean_job_title)
    cleaned["description_clean"] = cleaned["Description"].map(clean_description)
    return cleaned


def _write_csv(dataframe: pd.DataFrame, output_path: Path) -> None:
    output_path.parent.mkdir(parents=True, exist_ok=True)
    temporary_path = output_path.with_suffix(output_path.suffix + ".tmp")
    dataframe.to_csv(temporary_path, index=False, encoding="utf-8")
    temporary_path.replace(output_path)


def _write_json(document: dict[str, object], output_path: Path) -> None:
    output_path.parent.mkdir(parents=True, exist_ok=True)
    temporary_path = output_path.with_suffix(output_path.suffix + ".tmp")
    temporary_path.write_text(json.dumps(document, indent=2) + "\n", encoding="utf-8")
    temporary_path.replace(output_path)


def run_pipeline(
    input_path: Path,
    output_path: Path,
    report_path: Path,
) -> dict[str, object]:
    """Load, validate, clean, deduplicate, save, and report the jobs dataset."""
    LOGGER.info("Loading raw dataset: %s", input_path)
    raw_jobs = load_jobs_dataset(input_path)
    LOGGER.info("Loaded %d rows", len(raw_jobs))

    input_validation = validate_jobs(raw_jobs)
    LOGGER.info("Input validation complete")

    deduplicated_jobs, rows_removed = remove_exact_duplicates(raw_jobs)
    LOGGER.info("Removed %d exact duplicate rows", rows_removed)
    processed_jobs = clean_jobs(deduplicated_jobs)
    processed_validation = validate_jobs(processed_jobs)

    _write_csv(processed_jobs, output_path)
    LOGGER.info("Wrote %d processed rows to %s", len(processed_jobs), output_path)

    warning_count = sum(
        (
            input_validation.duplicate_id_count,
            input_validation.empty_description_count,
            input_validation.empty_job_title_count,
            input_validation.invalid_id_count,
        )
    )
    report: dict[str, object] = {
        "source_file": str(input_path),
        "processing_timestamp_utc": datetime.now(timezone.utc).isoformat(),
        "input_row_count": len(raw_jobs),
        "output_row_count": len(processed_jobs),
        "input_columns": list(raw_jobs.columns),
        "output_columns": list(processed_jobs.columns),
        "missing_value_counts": processed_validation.missing_value_counts,
        "duplicate_counts": {
            "input_duplicate_ids": input_validation.duplicate_id_count,
            "input_exact_complete_rows": input_validation.duplicate_complete_row_count,
            "output_duplicate_ids": processed_validation.duplicate_id_count,
            "output_exact_complete_rows": processed_validation.duplicate_complete_row_count,
        },
        "rows_removed": rows_removed,
        "empty_descriptions": input_validation.empty_description_count,
        "empty_job_titles": input_validation.empty_job_title_count,
        "invalid_ids": input_validation.invalid_id_count,
        "input_validation": input_validation.to_dict(),
        "processed_validation": processed_validation.to_dict(),
        "processing_status": "success_with_warnings" if warning_count else "success",
    }
    _write_json(report, report_path)
    LOGGER.info("Pipeline finished with status %s", report["processing_status"])
    return report


def main() -> None:
    root = Path(__file__).resolve().parents[2]
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, default=root / "data/raw/JobsDataset.csv")
    parser.add_argument("--output", type=Path, default=root / "data/processed/jobs_clean.csv")
    parser.add_argument(
        "--report", type=Path, default=root / "data/processed/data_quality_report.json"
    )
    args = parser.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    run_pipeline(args.input, args.output, args.report)


if __name__ == "__main__":
    main()
