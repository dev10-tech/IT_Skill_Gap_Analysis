"""CSV loading for the immutable Phase 1 public dataset."""

from pathlib import Path

import pandas as pd

from ingestion.dataset_inspector import DatasetValidationError, REQUIRED_COLUMNS, validate_header


class DatasetLoadError(RuntimeError):
    """Raised when the baseline raw dataset cannot be loaded safely."""


def load_jobs_dataset(csv_path: Path) -> pd.DataFrame:
    """Load the baseline CSV with UTF-8 handling and explicit schema failures.

    The returned frame preserves all source columns and values. It does not clean,
    discard, or otherwise alter the raw data.
    """
    if not csv_path.is_file():
        raise DatasetLoadError(f"Raw dataset file does not exist: {csv_path}")
    if csv_path.suffix.lower() != ".csv":
        raise DatasetLoadError(f"Raw dataset must be a CSV file: {csv_path}")

    try:
        dataframe = pd.read_csv(csv_path, encoding="utf-8-sig", on_bad_lines="error")
    except (UnicodeDecodeError, pd.errors.ParserError) as error:
        raise DatasetLoadError(f"Could not parse raw dataset {csv_path}: {error}") from error

    try:
        validate_header(list(dataframe.columns))
    except DatasetValidationError as error:
        raise DatasetLoadError(str(error)) from error

    # Retain this check beside the shared header validation to make the loader's
    # required source schema clear to callers and future dataset adapters.
    missing_columns = [column for column in REQUIRED_COLUMNS if column not in dataframe]
    if missing_columns:
        raise DatasetLoadError(f"Raw dataset is missing required columns: {missing_columns}")
    return dataframe
