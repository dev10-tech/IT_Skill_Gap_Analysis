# Data Directory

## Current baseline raw dataset

- Dataset: **IT Job Posts Descriptions**
- Raw filename: `raw/JobsDataset.csv`
- Source: Kaggle, George Papachristou
- Source URL: <https://www.kaggle.com/datasets/mscgeorges/itjobpostdescriptions>
- License: CC0: Public Domain (as listed on the Kaggle dataset page)
- Original retrieval date: not recorded; the file was already present when Phase 1 inspection began on 2026-09-09.

The raw CSV contains `ID`, `Query`, `Job Title`, and `Description`. It does **not** provide salary, location, company, experience, or posting-date fields; these are unavailable for this source and must not be inferred. The Kaggle page describes the job postings as data extracted in February 2019; that is source collection context, not a per-posting date field.

Source-to-internal-field documentation for later phases (no transformation has been run):

| Source column | Later internal meaning | Status |
| --- | --- | --- |
| `ID` | external job identifier | Available |
| `Query` | source search query / category | Available |
| `Job Title` | job title | Available |
| `Description` | raw job description | Available |
| salary, location, company, experience, posting date | corresponding internal fields | Unavailable |

`data/dataset_metadata.json` is generated from a read-only inspection of this CSV.

## Phase 2 processed dataset

- Processed data: `processed/jobs_clean.csv`
- Generated quality report: `processed/data_quality_report.json`
- Pipeline entry point: `analytics/src/pipeline.py`

Run the pipeline from the repository root after installing the documented Python dependencies:

```text
python -m pip install -r analytics/requirements.txt
python analytics/src/pipeline.py
```

The pipeline loads the raw CSV read-only, validates it, removes only exact complete-row duplicates (and records any removals), and writes cleaned copies. It preserves the source columns `ID`, `Query`, `Job Title`, and `Description`, and adds `description_raw`, `query_clean`, `job_title_clean`, and `description_clean`.

`description_clean` has only conservative changes: HTML markup removal, safe character normalization, and whitespace normalization. It does not extract skills, classify roles, or create unavailable source fields. `query_clean` uses whitespace normalization and case folding; the original `Query` is retained unchanged.

## Recommended baseline dataset

Use the public Kaggle dataset:

**IT Job Posts Descriptions**

It contains approximately 10,000 IT-related job postings and is listed as CC0/Public Domain on its Kaggle data page.

Place the downloaded raw file under:

```text
data/raw/
```

Do not modify the original raw file.

## Optional validation dataset

**IT Skills from Jobs**

This dataset contains job descriptions and associated IT/soft skills and is listed as Apache 2.0.

Use it only for validation/enrichment unless the research methodology explicitly states otherwise.

## Optional live source

Adzuna API can be added after obtaining credentials.

Never commit API keys.

## Raw vs processed

```text
data/raw/        original downloaded data
data/external/   external reference data
data/processed/  cleaned/transformed data
data/sample/     tiny synthetic samples for tests only
```

Synthetic test data must never be presented as research results.
