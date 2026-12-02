import json
from pathlib import Path

import pandas as pd
import pytest

from cleaning.text_cleaning import clean_description, clean_job_title, normalize_query
from ingestion.loader import DatasetLoadError, load_jobs_dataset
from pipeline import clean_jobs, run_pipeline
from validation import remove_exact_duplicates, validate_jobs


REQUIRED_COLUMNS = ["ID", "Query", "Job Title", "Description"]


def write_jobs_csv(path: Path, rows: list[list[object]], header=REQUIRED_COLUMNS) -> Path:
    pd.DataFrame(rows, columns=header).to_csv(path, index=False)
    return path


def test_loader_reads_utf8_dataset_and_preserves_source_columns(tmp_path):
    path = write_jobs_csv(tmp_path / "jobs.csv", [["1", "Data Scientist", "Analyst", "Café"]])

    loaded = load_jobs_dataset(path)

    assert list(loaded.columns) == REQUIRED_COLUMNS
    assert loaded.loc[0, "Description"] == "Café"


def test_loader_rejects_missing_file(tmp_path):
    with pytest.raises(DatasetLoadError, match="does not exist"):
        load_jobs_dataset(tmp_path / "missing.csv")


def test_loader_rejects_missing_required_column(tmp_path):
    path = write_jobs_csv(
        tmp_path / "incomplete.csv", [["1", "Data Scientist", "Analyst"]], REQUIRED_COLUMNS[:-1]
    )

    with pytest.raises(DatasetLoadError, match="missing columns"):
        load_jobs_dataset(path)


def test_conservative_text_and_field_cleaning():
    assert clean_description(" <p>Python&nbsp; &amp; SQL</p>\n") == "Python & SQL"
    assert clean_job_title("  Senior Java Developer  ") == "Senior Java Developer"
    assert normalize_query("  DATA Scientist ") == "data scientist"


def test_validation_reports_missing_empty_invalid_and_duplicate_values():
    dataframe = pd.DataFrame(
        [
            ["1", "Data", "Analyst", "Description"],
            ["1", "Data", "Analyst", "Description"],
            ["invalid", "", " ", " "],
        ],
        columns=REQUIRED_COLUMNS,
    )

    report = validate_jobs(dataframe)

    assert report.duplicate_id_count == 1
    assert report.duplicate_complete_row_count == 1
    assert report.empty_description_count == 1
    assert report.empty_job_title_count == 1
    assert report.invalid_id_count == 1


def test_exact_duplicate_removal_does_not_deduplicate_by_title():
    dataframe = pd.DataFrame(
        [
            ["1", "Data", "Analyst", "One"],
            ["2", "Data", "Analyst", "Two"],
            ["2", "Data", "Analyst", "Two"],
        ],
        columns=REQUIRED_COLUMNS,
    )

    deduplicated, removed = remove_exact_duplicates(dataframe)

    assert removed == 1
    assert len(deduplicated) == 2
    assert deduplicated["Job Title"].tolist() == ["Analyst", "Analyst"]


def test_cleaned_output_schema_contains_source_and_cleaned_fields():
    cleaned = clean_jobs(
        pd.DataFrame([["1", "Data", " Analyst ", "<b>SQL</b>"]], columns=REQUIRED_COLUMNS)
    )

    assert list(cleaned.columns) == REQUIRED_COLUMNS + [
        "description_raw",
        "query_clean",
        "job_title_clean",
        "description_clean",
    ]
    assert cleaned.loc[0, "Description"] == "<b>SQL</b>"
    assert cleaned.loc[0, "description_clean"] == "SQL"


def test_pipeline_writes_processed_data_and_generated_quality_report(tmp_path):
    source = write_jobs_csv(
        tmp_path / "jobs.csv",
        [
            ["1", " DATA ", " Analyst ", "<p>Python  &amp; SQL</p>"],
            ["1", " DATA ", " Analyst ", "<p>Python  &amp; SQL</p>"],
        ],
    )
    output = tmp_path / "processed" / "jobs_clean.csv"
    report_path = tmp_path / "processed" / "data_quality_report.json"

    report = run_pipeline(source, output, report_path)

    processed = pd.read_csv(output)
    persisted_report = json.loads(report_path.read_text(encoding="utf-8"))
    assert output.is_file()
    assert report_path.is_file()
    assert report["input_row_count"] == 2
    assert report["output_row_count"] == 1
    assert report["rows_removed"] == 1
    assert processed.loc[0, "description_clean"] == "Python & SQL"
    assert persisted_report["processing_status"] == "success_with_warnings"
