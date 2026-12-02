# Phase 9 — Relational Database & Storage Data Mart Report

> **Research & Implementation Objective**: Design, implement, and populate a persistent, indexed relational database mart (`data/processed/skillgap.db`) that durable stores the canonical IT skills taxonomy, processed job postings, primary survey respondent demographics, mathematical skill gap metrics, and machine-learning role clusters.
> 
> **Reference**: `docs/Architecture.md §7` & `docs/Phases.md Phase 9`  
> **Status**: ✅ **100% Complete & Verified**

---

## 1. Engine Architecture & Storage Strategy

### 1.1 Technology Selection: SQLite 3
- **Engine**: SQLite 3 (relational data mart), ANSI SQL-compliant.
- **Location**: `data/processed/skillgap.db` (~8.1 MB).
- **Driver**: Python Standard Library `sqlite3` (zero third-party pip dependencies).
- **Performance Characteristics**: Sub-millisecond indexed SELECT latency, WAL (Write-Ahead Logging) compatibility, zero-server administration footprint, and native multi-process read concurrency for API serving.
- **Architectural Separation**: Isolates persistent storage from presentation (React) and computation (Python NLP / Data Mining).

---

## 2. Relational Schema & Entity-Relationship Design

The schema (`analytics/src/database/schema.sql`) implements **8 core relational tables + 2 clustered role tables** with primary keys, foreign keys, cascading deletes, and performance-tuned indexes:

```mermaid
erDiagram
    SKILLS ||--o{ JOB_SKILLS : "identified in"
    JOBS ||--o{ JOB_SKILLS : "contains"
    SKILLS ||--o{ RESPONDENT_SKILLS : "reported by"
    SURVEY_RESPONDENTS ||--o{ RESPONDENT_SKILLS : "possesses"
    SKILLS ||--o{ SKILL_DEMAND_RESULTS : "aggregates"
    SKILLS ||--o{ SKILL_GAP_RESULTS : "analyzed in"
    ANALYSIS_RUNS ||--o{ SKILL_DEMAND_RESULTS : "produces"
    ANALYSIS_RUNS ||--o{ SKILL_GAP_RESULTS : "tracks"
    JOB_ROLES ||--o{ ROLE_SKILL_DEMAND : "mandates"
    SKILLS ||--o{ ROLE_SKILL_DEMAND : "demanded in"

    SKILLS {
        int id PK
        string name
        string normalized_name
        string category
        text aliases
        boolean active
    }
    JOBS {
        string id PK
        string source
        string query
        string title
        string cleaned_title
        text description
        text cleaned_description
    }
    SURVEY_RESPONDENTS {
        int id PK
        timestamp submission_timestamp
        string current_status
        string highest_qualification
        string curriculum_match
        string hiring_hurdle
    }
    JOB_ROLES {
        int id PK
        string slug
        string name
        int job_count
        float job_percentage
    }
```

---

## 3. Data Mart Table Specifications & Verified Record Counts

| # | Table Name | Verified Rows | Primary Key | Foreign Keys / Relationships | Purpose & Key Contents |
|---|---|:---:|---|---|---|
| 1 | **`skills`** | **120** | `id` (INTEGER) | None (Taxonomy Master) | Canonical skill dictionary, normalized lookup tokens, 17 technical categories, and JSON-encoded alias lists (`React.js`, `ReactJS` $\Rightarrow$ `React`). |
| 2 | **`jobs`** | **1,000** | `id` (VARCHAR) | None | Normalized sample IT job postings from 10k Kaggle corpus with raw and cleaned titles and descriptions. |
| 3 | **`job_skills`** | Many-to-Many | `(job_id, skill_id)` | `jobs(id)`, `skills(id)` | Many-to-many join table recording extracted skills per job posting along with NLP confidence score (1.0) and extraction method. |
| 4 | **`survey_respondents`** | **200** | `id` (INTEGER) | None | Anonymized primary survey data (N=200): academic status, qualification, curriculum alignment, hiring hurdles, and work preferences. |
| 5 | **`respondent_skills`** | Relational | `id` (INTEGER) | `survey_respondents(id)`, `skills(id)` | Normalized candidate-to-skill links categorizing competencies into programming languages vs modern tools. |
| 6 | **`analysis_runs`** | **1** | `id` (INTEGER) | None | Formal audit trail tracking pipeline run type, dataset version (1.0.0), taxonomy version (1.0.0), and start/completion timestamps. |
| 7 | **`skill_demand_results`** | **112** | `id` (INTEGER) | `analysis_runs(id)` | Precomputed market frequency rankings, posting counts, and demand percentages. |
| 8 | **`skill_gap_results`** | **16** | `id` (INTEGER) | `analysis_runs(id)` | Quantitative mathematical gap metrics ($\text{Demand} - \text{Student}$), priority scores, status classifications, and recommended actions. |
| 9 | **`job_roles`** | **6** | `id` (INTEGER) | None | KMeans-clustered ($k=6$) market archetypes with job volumes and market share percentages. |
| 10 | **`role_skill_demand`** | **118** | Relational | `job_roles(id)` | Skill requirement breakdown per role classified into **Must-Have** vs **Nice-to-Have** tiers. |

---

## 4. Key Empirical Queries from the Database Mart

### 4.1 Top 5 Skills by Industry Demand (from `skill_demand_results`)
```sql
SELECT rank, skill_name, category, demand_percentage, job_count
FROM skill_demand_results
ORDER BY rank ASC
LIMIT 5;
```
- **Rank #1: SQL** *(Databases)* $\rightarrow$ **23.64%** (2,364 postings)
- **Rank #2: Python** *(Programming Languages)* $\rightarrow$ **19.82%** (1,982 postings)
- **Rank #3: Statistics** *(Data Science)* $\rightarrow$ **14.08%** (1,408 postings)
- **Rank #4: Machine Learning** *(AI/ML)* $\rightarrow$ **13.31%** (1,331 postings)
- **Rank #5: R** *(Programming Languages)* $\rightarrow$ **12.21%** (1,221 postings)

### 4.2 Top 6 Clustered IT Job Roles (from `job_roles`)
```sql
SELECT id, name, job_count, job_percentage 
FROM job_roles 
ORDER BY id ASC;
```
1. **Full-Stack Web & Frontend Developer**: 1,642 jobs (**32.84%** market share)
2. **QA & Test Automation Engineer**: 1,544 jobs (**30.88%** market share)
3. **Backend & Enterprise Systems Engineer**: 1,119 jobs (**22.38%** market share)
4. **Data Scientist & AI / ML Engineer**: 299 jobs (**5.98%** market share)
5. **Systems & Cybersecurity Specialist**: 277 jobs (**5.54%** market share)
6. **Cloud Architect & DevOps Engineer**: 119 jobs (**2.38%** market share)

---

## 5. Automated Verification & Test Coverage

Phase 9 was verified through automated pytest unit tests in `analytics/tests/test_database.py`:
- `test_init_database`: Verifies clean schema initialization and table creation.
- `test_load_skills`: Validates 120 canonical skills and aliases insertion.
- `test_load_survey`: Confirms N=200 survey ingestion and relational skill linking.
- `test_load_analytics_and_gaps`: Verifies audit run logging and skill gap table population.
- `test_load_sample_jobs`: Verifies batch loading of jobs into indexed storage.

**Test Result:** `5 passed in 4.56s (100% pass rate)`.

---

## 6. Phase 9 Exit Criteria Checklist

- [x] SQLite database mart created at `data/processed/skillgap.db`.
- [x] Schema defined in `analytics/src/database/schema.sql` with constraints and indexes.
- [x] Taxonomy of 120 canonical skills loaded into `skills`.
- [x] 1,000 indexed job postings loaded into `jobs`.
- [x] Primary survey (N=200) loaded and anonymized into `survey_respondents` and `respondent_skills`.
- [x] 112 demand metrics populated in `skill_demand_results`.
- [x] 16 benchmark skill gaps populated in `skill_gap_results`.
- [x] 6 KMeans IT roles and 118 skill tiers populated in `job_roles` and `role_skill_demand`.
- [x] REST API server successfully queries database mart dynamically on port 8080.
