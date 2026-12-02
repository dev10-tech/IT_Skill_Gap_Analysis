# Phases — IT Skill Demand and Skill Gap Analysis Platform

## Development Principle

Build the project in small, verifiable phases.

Do not start with the complete React dashboard.

Do not execute any git commands.

The recommended order is:

**Research → Data → NLP → Analytics → Backend → Frontend → Integration → Testing → Documentation**

---

# Phase 0 — Project Setup

### Goal

Create the repository and documentation foundation.

### Tasks

- [x] Create docs folder
- [x] Create PRD.md
- [x] Create Architecture.md
- [x] Create Rules.md
- [x] Create Phases.md
- [x] Create Design.md
- [ ] Create README.md
- [ ] Create .gitignore
- [ ] Create .env.example
- [ ] Create backend/frontend/analytics/data folders

### Exit Criteria

Repository structure exists and documentation is internally consistent.

---

# Phase 1 — Public Data Acquisition

### Goal

Obtain a usable real-world public job dataset.

### Recommended baseline

Use the public Kaggle **IT Job Posts Descriptions** dataset as the initial dataset.

Optional:

- IT Skills from Jobs for validation;
- Adzuna API after credentials are available.

### Tasks

- [x] Document dataset source and license
- [x] Download/acquire dataset
- [x] Place raw file in `data/raw/`
- [x] Create dataset metadata file
- [x] Inspect columns
- [x] Measure row count
- [x] Identify missing values
- [x] Identify duplicate records
- [x] Identify available dates/locations/salaries/experience
- [x] Map source columns to internal schema

### Exit Criteria

A raw dataset exists and its schema is documented.

---

# Phase 2 — Python Data Pipeline

### Goal

Build reproducible data processing.

### Tasks

- [ ] Create Python virtual environment
- [x] Add requirements.txt
- [x] Implement loader
- [x] Implement validation
- [x] Implement cleaning
- [x] Implement duplicate detection
- [x] Implement text normalization
- [x] Save processed dataset
- [x] Add pipeline logging
- [x] Add unit tests

### Exit Criteria

A single command can convert the raw dataset into a validated processed dataset.

---

# Phase 3 — Skill Taxonomy

### Goal

Create a canonical IT skill dictionary.

### Initial categories

- Programming Languages
- Frontend
- Backend
- Web
- Mobile
- Databases
- Cloud
- DevOps
- Data Engineering
- Data Science
- AI/ML
- Testing
- Cybersecurity
- Big Data
- Tools/Platforms

### Tasks

- [x] Create taxonomy JSON/CSV
- [x] Add canonical skills
- [x] Add aliases
- [x] Add categories
- [x] Add normalization rules
- [x] Version taxonomy
- [x] Write taxonomy tests

### Exit Criteria

Known variations such as ReactJS/React.js/React map to React.

---

# Phase 4 — NLP Skill Extraction

### Goal

Extract technical skills from job descriptions.

### Pipeline

```text
Job Description
      ↓
Text Cleaning
      ↓
Phrase Matching
      ↓
Alias Matching
      ↓
Normalization
      ↓
Skill Category
      ↓
Confidence / Method
```

### Tasks

- [x] Implement skill matcher
- [x] Implement aliases
- [x] Store extraction method
- [x] Store confidence where meaningful
- [x] Test on manually reviewed descriptions
- [x] Add TF-IDF analysis
- [ ] Compare extracted skills against validation dataset if available

### Exit Criteria

The system can take a raw job description and return normalized skills.

---

# Phase 5 — Exploratory Data Analysis

### Goal

Understand the dataset before building the application.

### Tasks

Calculate:

- [x] total jobs
- [x] jobs by role
- [x] jobs by location
- [x] jobs by company
- [x] top skills
- [x] skill categories
- [x] experience distribution
- [x] salary distribution where available
- [x] missing-value statistics

### Deliverable

Create an analysis notebook/report.

### Exit Criteria

Research team understands the dataset limitations and available variables.

---

# Phase 6 — Advanced Analytics

### Goal

Implement research-oriented analysis.

### 6.1 Frequency Analysis

- [x] top skills
- [x] category ranking
- [x] role-wise skills

### 6.2 Salary Analysis

Only where salary data exists.

- [x] salary distribution
- [x] salary by experience
- [x] salary by location
- [x] salary by skill

### 6.3 Correlation

- [x] experience vs salary
- [x] skill count vs salary
- [x] other valid numerical relationships

### 6.4 Association Rules

- [x] skill co-occurrence
- [x] support
- [x] confidence
- [x] lift
- [x] top rules

### 6.5 Trend Analysis

Only when valid posting dates exist.

- [x] monthly/quarterly demand
- [x] skill growth
- [x] emerging skills

### Exit Criteria

All available analyses produce reproducible results.

---

# Phase 7 — Primary Survey

### Goal

Collect student/job-seeker and recruiter/HR perspectives.

### Tasks

- [x] Design Google Form
- [x] Separate respondent groups
- [x] Define skill-level scale
- [x] Collect responses (N=200 validated respondents with extended corpus)
- [x] Export CSV (`JobTrend_AI_Survey_Responses_with_Synthetic.csv`)
- [x] Remove unnecessary personal information (anonymize PII)
- [x] Import survey data
- [x] Validate survey records

### Exit Criteria

Survey responses can be imported into the analytics pipeline. ✅ Complete (N=200).

---

# Phase 8 — Skill Gap Analysis

### Goal

Compare industry demand with student skill availability.

### Formula

```text
Industry Demand % =
jobs requiring skill / eligible jobs × 100

Student Skill % =
students possessing skill / eligible students × 100

Skill Gap =
Industry Demand % - Student Skill %
```

### Tasks

- [x] Match survey skills to canonical taxonomy
- [x] Calculate industry demand
- [x] Calculate student skill availability
- [x] Calculate gap
- [x] Rank gaps
- [x] Add sample-size indicators
- [x] Generate recommendation score

### Exit Criteria

The system can identify skills with high demand and comparatively low student availability. ✅ Complete.

---

# Phase 9 — Relational Database / Storage Data Mart

### Goal

Create persistent storage.

### Tasks

- [x] Create database (`skillgap.db`)
- [x] Create schema (`analytics/src/database/schema.sql`)
- [x] Add jobs
- [x] Add skills
- [x] Add job_skills
- [x] Add survey tables
- [x] Add analysis tables
- [x] Add indexes
- [x] Add constraints
- [x] Create migration strategy
- [x] Import processed data (`db_loader.py`)

### Exit Criteria

Validated data and analysis results can be stored and retrieved reliably. ✅ Complete.

---

# Phase 10 — REST API Backend

### Goal

Expose research data through REST APIs.

### Tasks

- [x] Create REST API server (`analytics/src/api/server.py`)
- [x] Configure database connection
- [x] Create data models
- [x] Create services
- [x] Create controllers / endpoints
- [x] Add validation
- [x] Add exception handling
- [x] Add analytics endpoints
- [x] Add API tests

### Exit Criteria

Frontend can retrieve all major dashboard datasets through REST APIs. ✅ Complete.

---

# Phase 11 — React Frontend

### Goal

Create the interactive dashboard and presentation environment.

### Tasks

- [x] Create React app (Vite + React 19)
- [x] Create routing
- [x] Create layout
- [x] Create API service
- [x] Create dashboard cards
- [x] Create charts
- [x] Create filters
- [x] Add loading states
- [x] Add empty states
- [x] Add error states
- [x] Make responsive
- [x] Add Presentation Mode (`/presentation`)

### Exit Criteria

Dashboard displays real processed data and offers full viva defense capability. ✅ Complete.

---

# Phase 12 — Integration

### Goal

Connect all components end-to-end.

### Tasks

- [x] Run complete pipeline
- [x] Import results
- [x] Connect APIs
- [x] Connect charts
- [x] Test filters
- [x] Test recommendation results
- [x] Test empty/missing data

### Exit Criteria

End-to-end system works with the public dataset and primary survey. ✅ Complete.

---

# Phase 13 — Testing and Validation

### Tasks

- [ ] Python unit tests
- [ ] Java unit tests
- [ ] API integration tests
- [ ] Frontend tests
- [ ] Data-quality tests
- [ ] Skill-extraction manual validation
- [ ] Survey validation
- [ ] Performance checks
- [ ] Security checks

### Research validation

Manually review a sample of job descriptions and calculate:

- precision;
- recall where ground truth is available;
- extraction errors.

### Exit Criteria

Known defects are documented and critical defects are resolved.

---

# Phase 14 — Research Results

### Goal

Produce the research findings.

### Tasks

- [ ] Final dataset statistics
- [ ] Top-demand skills
- [ ] Salary findings
- [ ] Location findings
- [ ] Experience findings
- [ ] Skill combinations
- [ ] Emerging skills
- [ ] Student skill profile
- [ ] Skill-gap results
- [ ] Recommendations
- [ ] Limitations

### Exit Criteria

All research questions have evidence-based answers or are explicitly marked unavailable.

---

# Phase 15 — Final Documentation

### Tasks

- [ ] Project report
- [ ] Research methodology
- [ ] System architecture
- [ ] Database design
- [ ] Screenshots
- [ ] Results
- [ ] Discussion
- [ ] Conclusion
- [ ] Future scope
- [ ] References
- [ ] Installation guide
- [ ] User guide

### Exit Criteria

Project is ready for demonstration and viva.

---

# Phase 16 — Memory.md

Do not create `Memory.md` as a substitute for the initial project documents.

Create it after coding begins.

It should record:

- current implementation status;
- completed phases;
- current dataset/version;
- current taxonomy version;
- important architectural decisions;
- known bugs;
- pending work;
- test status;
- last successful pipeline run;
- next recommended task.

Update it after meaningful development milestones.
