"""Data-quality validation used before and after Phase 2 cleaning."""

from __future__ import annotations

from dataclasses import asdict, dataclass

import pandas as pd

from ingestion.dataset_inspector import REQUIRED_COLUMNS


@dataclass(frozen=True)
class ValidationReport:
    row_count: int
    missing_value_counts: dict[str, int]
    duplicate_id_count: int
    duplicate_complete_row_count: int
    empty_description_count: int
    empty_job_title_count: int
    invalid_id_count: int

    def to_dict(self) -> dict[str, object]:
        return asdict(self)


def _empty_count(series: pd.Series) -> int:
    return int(series.fillna("").astype(str).str.strip().eq("").sum())


def _invalid_id_count(series: pd.Series) -> int:
    """Count absent, non-integral, zero, and negative source identifiers."""
    numeric_ids = pd.to_numeric(series, errors="coerce")
    is_invalid = numeric_ids.isna() | numeric_ids.le(0) | numeric_ids.mod(1).ne(0)
    return int(is_invalid.sum())


def validate_jobs(dataframe: pd.DataFrame) -> ValidationReport:
    """Measure Phase 2 data-quality conditions without repairing source values."""
    missing_columns = [column for column in REQUIRED_COLUMNS if column not in dataframe.columns]
    if missing_columns:
        raise ValueError(f"Cannot validate jobs; missing required columns: {missing_columns}")

    return ValidationReport(
        row_count=len(dataframe),
        missing_value_counts={column: int(dataframe[column].isna().sum()) for column in dataframe.columns},
        duplicate_id_count=int(dataframe["ID"].duplicated().sum()),
        duplicate_complete_row_count=int(dataframe.duplicated().sum()),
        empty_description_count=_empty_count(dataframe["Description"]),
        empty_job_title_count=_empty_count(dataframe["Job Title"]),
        invalid_id_count=_invalid_id_count(dataframe["ID"]),
    )


def remove_exact_duplicates(dataframe: pd.DataFrame) -> tuple[pd.DataFrame, int]:
    """Remove only exact complete rows and return the explicit removal count."""
    deduplicated = dataframe.drop_duplicates().copy()
    return deduplicated, len(dataframe) - len(deduplicated)
