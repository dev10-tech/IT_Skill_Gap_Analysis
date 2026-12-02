# Architecture — IT Skill Demand and Skill Gap Analysis Platform

## 1. Architecture Goal

Build a modular system in which:

- React handles presentation;
- Java Spring Boot handles application APIs and business orchestration;
- Python handles data engineering, NLP and analytics;
- PostgreSQL stores normalized application/research data.

The system must work initially with public datasets and later support live API ingestion.

---

## 2. High-Level Architecture

```text
                         USERS
                           |
                           v
                  +----------------+
                  |  React Frontend|
                  +----------------+
                           |
                       REST/JSON
                           |
                           v
                  +----------------+
                  | Spring Boot API|
                  +----------------+
                    /      |       \
                   /       |        \
                  v        v         v
          +----------+ +-------+ +-----------+
          | PostgreSQL| | Python| | Auth/Admin|
          | Database  | |Engine | | (optional)|
          +----------+ +-------+ +-----------+
                         |
              +----------+----------+
              |          |          |
              v          v          v
          Pandas       NLP/TF-IDF  Data Mining
              |          |          |
              +----------+----------+
                         |
                         v
                 Analytical Results
                         |
                         v
                    PostgreSQL
                         |
                         v
                  Spring Boot API
                         |
                         v
                   React Charts
```

---

## 3. Technology Stack

### Frontend

- React
- React Router
- Axios
- Recharts or Chart.js
- CSS/Tailwind/Bootstrap

Use one chart library consistently. Do not install multiple charting libraries without a requirement.

### Backend

- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- PostgreSQL JDBC driver
- Bean Validation
- Lombok only if the team prefers it

### Data / Analytics

- Python 3.x
- Pandas
- NumPy
- scikit-learn
- spaCy where useful
- mlxtend for association rules if required
- openpyxl for Excel import if required

### Database

- PostgreSQL

### Build / Version Control

- Maven
- Git
- GitHub

---

## 4. Repository Structure

```text
IT-Skill-Gap-Analysis/
|
+-- docs/
|   +-- PRD.md
|   +-- Architecture.md
|   +-- Rules.md
|   +-- Phases.md
|   +-- Design.md
|   +-- Memory.md              # create after coding begins
|
+-- backend/
|   +-- pom.xml
|   +-- src/
|       +-- main/
|           +-- java/
|           +-- resources/
|
+-- frontend/
|   +-- package.json
|   +-- src/
|       +-- components/
|       +-- pages/
|       +-- services/
|       +-- hooks/
|       +-- utils/
|       +-- charts/
|
+-- analytics/
|   +-- requirements.txt
|   +-- src/
|       +-- ingestion/
|       +-- cleaning/
|       +-- taxonomy/
|       +-- nlp/
|       +-- analysis/
|       +-- recommendations/
|       +-- export/
|   +-- tests/
|
+-- data/
|   +-- raw/
|   +-- processed/
|   +-- external/
|   +-- sample/
|   +-- README.md
|
+-- scripts/
|   +-- import_dataset.*
|   +-- run_pipeline.*
|
+-- .env.example
+-- .gitignore
+-- README.md
```

---

## 5. Data Flow

### 5.1 Public Dataset Flow

```text
Public Dataset
      |
      v
data/raw/
      |
      v
Python ingestion
      |
      v
Schema mapping
      |
      v
Validation
      |
      v
Cleaning
      |
      v
Skill extraction
      |
      v
Normalization
      |
      v
Analytics
      |
      v
PostgreSQL / processed files
      |
      v
Spring Boot API
      |
      v
React dashboard
```

### 5.2 Adzuna API Flow

```text
Adzuna API
    |
    v
Python API client
    |
    v
Raw JSON archive
    |
    v
Schema mapper
    |
    v
Validation / cleaning
    |
    v
NLP + analytics
```

The Adzuna API requires credentials. The application must not require Adzuna to run the baseline research project.

---

## 6. Service Responsibilities

### React

Responsible for:

- navigation;
- filters;
- charts;
- tables;
- user interaction;
- dashboard presentation.

React must not implement the main skill-gap calculation.

### Spring Boot

Responsible for:

- REST endpoints;
- request validation;
- database access;
- analytical result retrieval;
- filtering;
- API error handling;
- orchestration of Python jobs if needed.

### Python

Responsible for:

- dataset ingestion;
- cleaning;
- NLP;
- skill extraction;
- skill normalization;
- statistical analysis;
- association rules;
- trend analysis;
- recommendation score generation.

Python should output structured results rather than UI-specific HTML.

### PostgreSQL

Responsible for:

- jobs;
- skills;
- job-skill relationships;
- survey respondents;
- respondent skills;
- analytical result tables;
- source metadata.

---

## 7. Proposed Database Model

### jobs

```text
id
source_id
source_name
external_job_id
job_title
company_name
location
experience_min
experience_max
salary_min
salary_max
salary_currency
employment_type
description
posted_date
source_url
created_at
```

### skills

```text
id
name
normalized_name
category
aliases
active
```

### job_skills

```text
job_id
skill_id
confidence
extraction_method
```

### survey_respondents

```text
id
education
experience_level
role_type
location
created_at
```

Do not store unnecessary personally identifiable information.

### respondent_skills

```text
respondent_id
skill_id
skill_level
source
```

### respondent_learning_skills

```text
respondent_id
skill_id
priority
```

### analysis_runs

```text
id
analysis_type
dataset_version
taxonomy_version
parameters_json
started_at
completed_at
status
```

### skill_demand_results

```text
analysis_run_id
skill_id
job_count
demand_percentage
rank
```

### skill_gap_results

```text
analysis_run_id
skill_id
industry_demand_percentage
student_skill_percentage
gap_percentage
priority_score
```

---

## 8. REST API Design

### Health

```text
GET /api/health
```

### Jobs

```text
GET /api/jobs
GET /api/jobs/{id}
GET /api/jobs/summary
```

### Skills

```text
GET /api/skills
GET /api/skills/top
GET /api/skills/{id}
```

### Analytics

```text
GET /api/analytics/overview
GET /api/analytics/skill-demand
GET /api/analytics/skill-gap
GET /api/analytics/salary
GET /api/analytics/location
GET /api/analytics/experience
GET /api/analytics/trends
GET /api/analytics/skill-combinations
```

### Survey

```text
POST /api/survey/import
GET /api/survey/summary
```

### Recommendations

```text
GET /api/recommendations
```

---

## 9. Python ↔ Java Integration

For the first implementation, prefer a batch-oriented architecture:

```text
Python Pipeline
      |
      v
Processed CSV/JSON
      |
      v
Spring Boot Import Service
      |
      v
PostgreSQL
```

Do not create a Python microservice unless there is a real need.

If later required, Python analytics can expose an internal HTTP service, but this is not required for MVP.

This keeps deployment and debugging simpler.

---

## 10. Data Pipeline

```text
INGEST
  ↓
VALIDATE
  ↓
CLEAN
  ↓
NORMALIZE
  ↓
EXTRACT SKILLS
  ↓
CATEGORIZE SKILLS
  ↓
STORE
  ↓
ANALYZE
  ↓
GENERATE RESULTS
  ↓
DASHBOARD
```

Every stage should be independently testable.

---

## 11. Public Data Bootstrap

The repository must provide a documented process for obtaining the baseline public dataset.

Recommended baseline dataset:

**IT Job Posts Descriptions — 10,000 IT-related job postings, CC0/Public Domain according to its Kaggle data page.**

Optional:

**IT Skills from Jobs — job descriptions plus associated IT skills, Apache 2.0 according to its Kaggle data page.**

The ingestion layer must map source-specific columns into the internal `jobs` schema.

Do not assume all sources contain:

- salary;
- location;
- date;
- company;
- experience.

Missing values must remain unknown.

---

## 12. Environment Variables

Use `.env.example`.

Example:

```text
DATABASE_URL=jdbc:postgresql://localhost:5432/skill_gap
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=change_me

ADZUNA_APP_ID=
ADZUNA_APP_KEY=

PYTHON_ANALYTICS_PATH=../analytics
```

Never commit real credentials.

---

## 13. Deployment Strategy

### Development

```text
React        → localhost:3000
Spring Boot  → localhost:8080
PostgreSQL   → localhost:5432
Python       → local virtual environment
```

### Production

Containerization can be added later:

```text
React container
Spring Boot container
PostgreSQL container
Python worker/container
```

Do not make Docker/Kubernetes mandatory for the first milestone.

---

## 14. Architecture Principles

1. Keep raw data immutable.
2. Keep processed data reproducible.
3. Separate research logic from presentation.
4. Avoid duplicating skill definitions.
5. Use database constraints where useful.
6. Log data-source and analysis versions.
7. Never fabricate missing data.
8. Keep public-data licensing information with each source.
9. Prefer simple batch processing before microservices.
10. Make every major analytical result traceable to a dataset and analysis run.
