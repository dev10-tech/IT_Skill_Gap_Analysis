"""Inspect the Phase 1 raw IT Job Posts Descriptions CSV without altering it."""

from __future__ import annotations

import argparse
import csv
import json
from collections import Counter
from dataclasses import asdict, dataclass
from datetime import date
from pathlib import Path
from typing import Any


REQUIRED_COLUMNS = ("ID", "Query", "Job Title", "Description")
DEFAULT_DATASET_NAME = "IT Job Posts Descriptions"
DEFAULT_SOURCE = "Kaggle (George Papachristou)"
DEFAULT_SOURCE_URL = "https://www.kaggle.com/datasets/mscgeorges/itjobpostdescriptions"
DEFAULT_LICENSE = "CC0: Public Domain"


class DatasetValidationError(ValueError):
    """Raised when a raw CSV cannot be safely inspected as the baseline dataset."""


@dataclass(frozen=True)
class ColumnMetadata:
    name: str
    data_type: str


def _is_missing(value: str | None) -> bool:
    """Return whether a CSV value is empty; whitespace-only descriptions remain data."""
    return value is None or value == ""


def _infer_data_type(values: list[str | None]) -> str:
    """Infer a conservative, Pandas-compatible summary type from non-empty CSV values."""
    observed = [value for value in values if not _is_missing(value)]
    if not observed:
        return "object"
    try:
        for value in observed:
            int(value)  # type: ignore[arg-type]
        return "int64"
    except ValueError:
        pass
    try:
        for value in observed:
            float(value)  # type: ignore[arg-type]
        return "float64"
    except ValueError:
        return "object"


def validate_header(fieldnames: list[str] | None) -> list[str]:
    """Validate the known baseline CSV header and return it unchanged."""
    if not fieldnames:
        raise DatasetValidationError("CSV header is missing.")
    if any(name == "" for name in fieldnames):
        raise DatasetValidationError("CSV header contains an empty column name.")
    duplicates = [name for name, count in Counter(fieldnames).items() if count > 1]
    if duplicates:
        raise DatasetValidationError(f"CSV header has duplicate columns: {duplicates}")
    missing_required = [name for name in REQUIRED_COLUMNS if name not in fieldnames]
    if missing_required:
        raise DatasetValidationError(
            f"CSV is not the expected baseline schema; missing columns: {missing_required}"
        )
    return fieldnames


def inspect_dataset(csv_path: Path) -> dict[str, Any]:
    """Return raw-data statistics after read-only validation of one baseline CSV."""
    if csv_path.suffix.lower() != ".csv":
        raise DatasetValidationError("Dataset must be a CSV file.")
    if not csv_path.is_file():
        raise DatasetValidationError(f"Dataset file does not exist: {csv_path}")

    with csv_path.open("r", encoding="utf-8-sig", newline="") as raw_file:
        reader = csv.DictReader(raw_file)
        fieldnames = validate_header(reader.fieldnames)
        rows = list(reader)

    if any(None in row for row in rows):
        raise DatasetValidationError("At least one row has more values than the CSV header.")

    values_by_column = {name: [row.get(name) for row in rows] for name in fieldnames}
    columns = [
        asdict(ColumnMetadata(name=name, data_type=_infer_data_type(values_by_column[name])))
        for name in fieldnames
    ]
    missing_value_summary = {
        name: sum(_is_missing(value) for value in values_by_column[name]) for name in fieldnames
    }
    duplicate_count = len(rows) - len(
        {tuple(row.get(name) for name in fieldnames) for row in rows}
    )

    return {
        "raw_filename": csv_path.name,
        "row_count": len(rows),
        "column_count": len(fieldnames),
        "columns": columns,
        "missing_value_summary": missing_value_summary,
        "duplicate_count": duplicate_count,
        "unique_job_title_count": len(
            {value for value in values_by_column["Job Title"] if not _is_missing(value)}
        ),
        "unique_query_count": len(
            {value for value in values_by_column["Query"] if not _is_missing(value)}
        ),
        "unique_queries": sorted(
            {value for value in values_by_column["Query"] if not _is_missing(value)}
        ),
    }


def build_metadata(csv_path: Path, retrieval_date: str) -> dict[str, Any]:
    """Build the source-attributed metadata document required for Phase 1."""
    return {
        "dataset_name": DEFAULT_DATASET_NAME,
        "source": DEFAULT_SOURCE,
        "source_url": DEFAULT_SOURCE_URL,
        "license": DEFAULT_LICENSE,
        "retrieval_date": retrieval_date,
        **inspect_dataset(csv_path),
    }


def main() -> None:
    root = Path(__file__).resolve().parents[3]
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--input", type=Path, default=root / "data" / "raw" / "JobsDataset.csv"
    )
    parser.add_argument(
        "--output", type=Path, help="Optional path for a JSON metadata document."
    )
    parser.add_argument(
        "--retrieval-date",
        default="not recorded; dataset existed before Phase 1 inspection on " + date.today().isoformat(),
        help="Source retrieval date. Leave the default when the original download date is unknown.",
    )
    args = parser.parse_args()
    metadata = build_metadata(args.input, args.retrieval_date)
    rendered = json.dumps(metadata, indent=2, ensure_ascii=False) + "\n"
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(rendered, encoding="utf-8")
    print(rendered, end="")


if __name__ == "__main__":
    main()
