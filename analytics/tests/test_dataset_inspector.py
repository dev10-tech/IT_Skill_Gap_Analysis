"""Unit tests for Phase 1 raw CSV inspection and validation."""

import csv
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from ingestion.dataset_inspector import DatasetValidationError, inspect_dataset, validate_header


class DatasetInspectorTests(unittest.TestCase):
    def write_csv(self, header, rows):
        temporary_directory = tempfile.TemporaryDirectory()
        self.addCleanup(temporary_directory.cleanup)
        path = Path(temporary_directory.name) / "fixture.csv"
        with path.open("w", encoding="utf-8", newline="") as file:
            writer = csv.writer(file)
            writer.writerow(header)
            writer.writerows(rows)
        return path

    def test_inspection_reports_schema_missing_values_duplicates_and_unique_counts(self):
        path = self.write_csv(
            ["ID", "Query", "Job Title", "Description"],
            [
                ["1", "Data Scientist", "Analyst", "Build models"],
                ["2", "Data Scientist", "Analyst", ""],
                ["2", "Data Scientist", "Analyst", ""],
            ],
        )

        result = inspect_dataset(path)

        self.assertEqual(result["row_count"], 3)
        self.assertEqual(result["column_count"], 4)
        self.assertEqual(result["columns"][0], {"name": "ID", "data_type": "int64"})
        self.assertEqual(result["missing_value_summary"]["Description"], 2)
        self.assertEqual(result["duplicate_count"], 1)
        self.assertEqual(result["unique_job_title_count"], 1)
        self.assertEqual(result["unique_query_count"], 1)

    def test_validation_rejects_missing_required_columns(self):
        with self.assertRaisesRegex(DatasetValidationError, "missing columns"):
            validate_header(["ID", "Query", "Job Title"])

    def test_inspection_rejects_non_csv_file(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "fixture.txt"
            path.write_text("not a CSV", encoding="utf-8")
            with self.assertRaisesRegex(DatasetValidationError, "must be a CSV"):
                inspect_dataset(path)


if __name__ == "__main__":
    unittest.main()
