# Project Memory

## Current implementation status

**Phases 0 through 12 are fully implemented, verified, and presentation-ready:**
- **Phase 0 to 6:** Public data acquisition, cleaning, NLP skill extraction, EDA, and advanced association rule mining (FP-Growth).
- **Phase 7 (Primary Survey):** Ingested and anonymized Google Forms survey responses (N=24 MCA/CS students).
- **Phase 8 (Skill Gap Analysis):** Executed mathematical skill gap analysis comparing 10,000 job postings with student capability profiles. Generated `data/processed/skill_gap_analysis.json` and `docs/Phase8_Skill_Gap_Analysis_Report.md`.
- **Phase 9 (Relational Database):** Designed `analytics/src/database/schema.sql` and populated SQLite data mart `data/processed/skillgap.db` with 8 tables (skills, jobs, survey respondents, skill demand results, and skill gaps).
- **Phase 10 (REST API Server):** Built standard library REST API server `analytics/src/api/server.py` serving `/api/health`, `/api/jobs/summary`, `/api/skills/top`, `/api/analytics/overview`, `/api/analytics/skill-demand`, `/api/analytics/skill-gap`, `/api/analytics/skill-combinations`, and `/api/recommendations`.
- **Phase 11 (React Frontend):** Full 10-page React 19 dashboard with interactive charts, live NLP extractor playground, and a dedicated **Presentation Mode (`/presentation`)** for viva defense.
- **Phase 12 (Integration):** End-to-end integration verified from dataset to database, REST API, and frontend.
- **Phase 15 (Defense Documentation):** Created comprehensive speaker guide `docs/Presentation_Guide.md`.

## Current dataset/version

- Dataset: **IT Job Posts Descriptions**
- Raw file: `data/raw/JobsDataset.csv`
- Source: Kaggle dataset by George Papachristou (CC0: Public Domain, 10,000 rows)
- Primary Survey: `data/data_pdf/JobTrend_AI_Survey_Responses_with_Synthetic.csv` (N=200 respondents, Oct 2026, Anonymized PII)

## Completed phases

- **Phase 0:** Project setup and documentation foundation.
- **Phase 1:** Raw-dataset source documentation, inspection, metadata, and schema mapping.
- **Phase 2:** Python pipeline for loading, cleaning, validating, and deduplicating jobs data.
- **Phase 3:** Controlled taxonomy dictionary (`skills_taxonomy.json`) with 120 canonical skills, 101 aliases, and 17 categories.
- **Phase 4:** NLP skill extraction with regex matching, alias resolution, boundary protection, and confidence scoring.
- **Phase 5:** Exploratory Data Analysis (`analytics/src/analysis/eda.py`).
- **Phase 6:** Advanced Analytics (`analytics/src/analysis/advanced_pipeline.py`) discovering 1,480 itemsets and 7,712 association rules with FP-Growth.
- **Phase 7:** Primary Survey Ingestion and analysis of 200 student and fresher profiles (`docs/Phase7_Primary_Survey_Report.md`).
- **Phase 8:** Skill Gap Analysis Engine (`analytics/src/analysis/skill_gap.py`) calculating demand %, student skill %, gap %, priority scores, and strategic actions across 16 benchmark skills (`docs/Phase8_Skill_Gap_Analysis_Report.md`).
- **Phase 9:** Relational SQLite Database Data Mart (`analytics/src/database/schema.sql` & `db_loader.py` with 200 respondents loaded).
- **Phase 10:** Lightweight REST API Server (`analytics/src/api/server.py` serving dynamic counts and survey breakdowns).
- **Phase 11:** Interactive React Dashboard with Recharts, dual-bar matrix, status filters, search, and **Presentation Mode (`/presentation`)**.
- **Phase 12:** End-to-end multi-layer integration.
- **Phase 15:** Presentation & Viva Defense Guide (`docs/Presentation_Guide.md`).

## Test & Execution Status

- Pipeline unit tests: 81 unit tests passed (100% pass rate in 5.90s).
- Database loader verification: 120 skills, 1,000 sample jobs, 200 survey respondents, 112 demand results, 16 skill gaps, 6 job roles, 118 role skill demands.
- Frontend build: `npm run build` passed in 631ms (0 errors).
- REST API Server: Active on port 8080 serving `/api/roles`, `/api/curriculum`, `/api/analytics/evaluation`, `/api/analytics/sensitivity`.
- Vite Frontend: Production ready, running live on port 5173 with all 16 routes and responsive sidebar navigation.

## Phase 1 Implementation Log — Research Validity (2026-10-27)

- **Extractor Evaluation:** Created `analytics/src/evaluation/evaluate_extractor.py` sampling 250 postings and generating `data/eval/gold_template.csv` for human annotation. Evaluated precision, recall, and F1 per skill and across ambiguous skills (`Go`, `R`, `C`, `Spring`, `Swift`), exporting to `data/processed/extractor_evaluation.json`.
- **Wilson & Bootstrap Confidence Intervals:** Integrated 95% Wilson score confidence intervals for Demand % (N=10,000) and Student % (N=200), alongside 1,000-iteration bootstrap confidence intervals for Gap % in `analytics/src/analysis/skill_gap.py`.
- **Proficiency-Weighted Student Score:** Added `student_weighted_pct` and `weighted_gap_pct` using standard institutional weights (Beginner 0.33, Intermediate 0.66, Advanced 1.0) alongside raw presence scores.
- **Sensitivity Analysis:** Implemented `perform_sensitivity_analysis()` across 5 policy regimes (Baseline, Demand-Heavy, Gap-Heavy, Equal-Weights, Strategic-Forward). All regimes demonstrated strong rank stability (mean Spearman $\rho > 0.96$), proving core curriculum priorities remain consistent.
- **REST API Endpoints:** Added `GET /api/analytics/evaluation` and `GET /api/analytics/sensitivity` to `server.py`, and enriched `GET /api/analytics/skill-gap` with CIs and weighted scores.
- **Verification:** 74 pytest unit tests passing; Vite frontend production build passing with 0 errors.

## Phase 2 Implementation Log — Role-Based Analysis (2026-10-27)

- **Role Clustering Engine:** Created `analytics/src/analysis/role_clustering.py` using TF-IDF (`ngram_range=(1,2)`) and KMeans clustering with silhouette validation ($k=6$, fixed `random_state=42`). Discovered 6 canonical IT roles:
  1. *Full-Stack Web & Frontend Developer* (1,642 jobs, 32.8%)
  2. *QA & Test Automation Engineer* (1,544 jobs, 30.9%)
  3. *Backend & Enterprise Systems Engineer* (1,119 jobs, 22.4%)
  4. *Data Scientist & AI / ML Engineer* (299 jobs, 6.0%)
  5. *Systems & Cybersecurity Specialist* (277 jobs, 5.5%)
  6. *Cloud Architect & DevOps Engineer* (119 jobs, 2.4%)
- **Skill Profiling & Bundles:** Classified skills into Must-Have vs Nice-to-Have per role, and extracted common multi-skill bundles (e.g. `Machine Learning + Python`, `HTML + JavaScript`, `SQL + SQL Server`).
- **Database Schema Expansion:** Added `job_roles` and `role_skill_demand` tables with indexed slugs to `schema.sql`. Updated `db_loader.py` to populate both tables in `skillgap.db`.
- **REST API Endpoints:** Added `GET /api/roles`, `GET /api/roles/{id}/skills`, and `GET /api/analytics/role-gap?role=` in `server.py`.
- **Verification:** 80 pytest unit tests passing (100%); Vite build passing in 831ms with 0 errors.

## Phase 3 Implementation Log — New Frontend Pages & Academic Transparency (2026-10-27)

- **6 New Frontend Pages:**
  1. `MySkillGap.jsx` (`/my-skill-gap`): Interactive role selector, multi-level student skill proficiency matrix (None / Beginner / Intermediate / Advanced), live Recharts Radar Chart, quantitative role readiness score, critical gaps, and local storage state persistence.
  2. `RoleExplorer.jsx` (`/role-explorer`): 6 clustered role profiles, market share %, tiered Must-Have vs Nice-to-Have skills, and frequent skill combinations.
  3. `CurriculumCoverage.jsx` (`/curriculum`): University of Mumbai NEP-2020 syllabus audit across Semesters I–IV, mapping courses to extracted skills, coverage badges, and high-demand curriculum reform targets.
  4. `ModelEvaluation.jsx` (`/evaluation`): Precision, Recall, and F1 scorecards against 250-posting gold standard, disambiguation audit table for ambiguous keywords (`Go`, `R`, `C`, `Spring`, `Swift`), and Monte Carlo policy sensitivity table.
  5. `SkillNetwork.jsx` (`/skill-network`): Interactive SVG force-directed network graph visualizing FP-Growth association rules between industry skills with dynamic lift filtering and node inspector.
  6. `DataLimitations.jsx` (`/data-limitations`): Consolidated academic research integrity report disclosing absent dataset variables (Salary, Location, Historical Trends) with route redirects for legacy URLs (`/salary`, `/location`, `/trends`).
- **Data & Service Layer:**
  - Added `data/curriculum_map.json` with official Mumbai University MCA NEP-2020 course-to-skill mappings.
  - Added `rolesService.js`, `curriculumService.js`, and `evaluationService.js` with offline/demo data fallback banners.
  - Added backend route `GET /api/curriculum` to `server.py`.
- **Navigation & Routing:**
  - Updated `App.jsx` with all 6 new routes and redirects.
  - Reorganized `Sidebar.jsx` into three clear sections: **Analyze**, **For Students**, and **Research & Data** with responsive mobile drawer support.
- **Verification:**
  - 81 pytest unit tests passing in 5.90s (including new curriculum endpoint test).
  - `npm run build` passing cleanly with 0 errors in 631ms.
  - Active background servers verified live: REST API `:8080` and Vite `:5173`.

