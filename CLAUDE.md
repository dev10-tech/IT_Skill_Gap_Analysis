# CLAUDE.md — IT Skill Demand & Skill Gap Analysis Platform

> **Project Context & Instructions for Claude (Claude Code / Claude Projects / Claude.ai)**
>
> This file contains the complete architecture, commands, codebase structure, database schema, API contracts, rules, and update guidelines for the **IT Skill Demand and Skill Gap Analysis** platform. Use this file as your single source of truth when modifying or extending this repository.

---

## 1. Project Overview

- **Project Name:** IT Skill Demand and Skill Gap Analysis Platform
- **Type:** MCA Final Research Project / Full-Stack Data Intelligence System
- **Core Objective:** Bridge the gap between academic IT preparation and real-world industry demand by quantitatively comparing:
  1. **Industry Demand:** 10,000 IT job postings analyzed via NLP skill extraction.
  2. **Student Capability:** Primary survey data from 200 MCA/CS students and freshers.
  3. **Skill Gap Engine:** Mathematical gap calculation (`Gap % = Demand % - Student %`), priority scoring, and curriculum recommendations.
- **Data Integrity Rule:** Dataset does **not** contain salary, posting date, or granular location. **Never hallucinate or invent dummy figures** for these fields; they are strictly documented as `Unavailable / Not in dataset`.

---

## 2. Technology Stack

| Layer | Technology | Details |
|---|---|---|
| **Frontend** | React 19, Vite 8 | React Router v7, Recharts 3, Axios, Vanilla CSS design system |
| **API Backend** | Python 3.11 (Standard Library) | `analytics/src/api/server.py` running on `http://localhost:8080` (zero external pip dependencies) |
| **Database** | SQLite3 Data Mart | `data/processed/skillgap.db` (8 relational tables, indexed) |
| **Analytics & NLP**| Python 3.11, Pandas, Scikit-learn | FP-Growth association rules (1,480 itemsets), Regex + boundary-protected NLP skill extraction |
| **Alternative Backend Target** | Java 17+, Spring Boot 3 | Planned parity target per `docs/Architecture.md` |

---

## 3. Environment & Execution Commands

### Prerequisites on Windows
- **Node.js:** v24+ (Node & npm installed in PATH)
- **Python:** Python 3.11 installed at:
  `C:\Users\Devendra Nicham\AppData\Local\Programs\Python\Python311\python.exe`

### Run Backend API (Port 8080)
```powershell
# From project root:
python analytics/src/api/server.py
# Or using full python path:
& "C:\Users\Devendra Nicham\AppData\Local\Programs\Python\Python311\python.exe" analytics\src\api\server.py
```
- Health Check: `http://localhost:8080/api/health`

### Run Frontend Dashboard (Port 5173)
```powershell
cd frontend
npm run dev
```
- Dashboard URL: `http://localhost:5173/` or `http://127.0.0.1:5173/`

### Other Common Commands
```powershell
# Build frontend for production
cd frontend
npm run build

# Run data pipeline (data cleaning, NLP extraction, SQLite DB population)
cd analytics
python src/pipeline.py

# Run unit tests
cd analytics
pytest tests/ -v
```

---

## 4. Repository Structure & Key Files

```
ITskillGapAnalysis-main/
│
├── CLAUDE.md                    # This file (Full AI context & prompt guide)
├── README.md                    # Project presentation & setup guide
├── .gitignore                   # Ignores large raw CSVs & node_modules
│
├── frontend/                    # React 19 + Vite Frontend Application
│   ├── vite.config.js           # Configured to host on 0.0.0.0:5173
│   ├── package.json             # React 19, Recharts 3, react-router-dom v7
│   └── src/
│       ├── App.jsx              # Main router & AppShell with responsive sidebar
│       ├── index.css            # Dark/light glassmorphic tokens & typography
│       ├── config/
│       │   └── api.js           # Central Axios client (points to http://localhost:8080)
│       ├── data/
│       │   ├── realData.js      # Fallback benchmark data (survey & Kaggle aggregates)
│       │   └── mockData.js      # Secondary fallback fixtures
│       ├── services/            # API Service Layer (graceful fallback to local data)
│       │   ├── dashboardService.js
│       │   ├── skillDemandService.js
│       │   ├── skillGapService.js
│       │   ├── combinationsService.js
│       │   ├── recommendationsService.js
│       │   └── ...
│       ├── components/          # Reusable UI widgets (KpiCard, Sidebar, Header)
│       └── pages/               # 10 Dashboard Views:
│           ├── Dashboard.jsx            # High-level metrics, top skills, survey snapshot
│           ├── NlpPlayground.jsx        # Live interactive NLP skill extractor tool
│           ├── SkillDemand.jsx          # Top demanded skills & category breakdown
│           ├── SkillGap.jsx             # Dual-bar industry vs student gap matrix
│           ├── SkillCombinations.jsx    # FP-Growth co-occurring skill association rules
│           ├── Recommendations.jsx      # Tier 1/2/3 learning roadmap
│           ├── Methodology.jsx          # Academic workflow, formulas, research ethics
│           ├── Salary.jsx               # Transparent "Unavailable" notice
│           ├── Location.jsx             # Transparent "Unavailable" notice
│           └── Trends.jsx               # Transparent "Unavailable" notice
│
├── analytics/                   # Python Analytics Engine & API
│   ├── requirements.txt
│   └── src/
│       ├── api/
│       │   └── server.py        # REST API Server (Python http.server, CORS enabled)
│       ├── database/
│       │   ├── schema.sql       # 8-table relational schema
│       │   └── db_loader.py     # SQLite mart loader
│       ├── taxonomy/
│       │   └── skills_taxonomy.json # 120 canonical skills, 101 aliases, 17 categories
│       ├── extraction/
│       │   └── extractor.py     # Regex & boundary-protected NLP extraction
│       ├── analysis/
│       │   ├── eda.py           # Descriptive statistics
│       │   ├── advanced_pipeline.py # FP-Growth rule mining
│       │   └── skill_gap.py     # Skill gap formula & priority ranker
│       └── pipeline.py          # End-to-end automation runner
│
├── data/
│   ├── raw/JobsDataset.csv      # Kaggle 10k IT Job Posts (CC0)
│   ├── data_pdf/                # Primary survey responses (N=200)
│   └── processed/
│       ├── skillgap.db          # Main SQLite database mart
│       ├── skill_gap_analysis.json
│       ├── advanced_analytics.json
│       └── eda_summary.json
│
└── docs/                        # Complete MCA Documentation
    ├── PRD.md                   # Product Requirements Document
    ├── Architecture.md          # System Architecture & API specs
    ├── Design.md                # UI/UX Design System
    ├── Rules.md                 # Mandatory engineering rules
    ├── Phases.md                # Development roadmap (Phases 0-15)
    ├── Memory.md                # Chronological progress log
    ├── MCA_Project_Report.md    # Academic thesis report (25k+ words)
    └── Presentation_Guide.md    # Viva voce speaking notes & Q&A prep
```

---

## 5. REST API Endpoints Specification

Base URL: `http://localhost:8080` (or `http://127.0.0.1:8080`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | System status, version, and SQLite connectivity |
| `GET` | `/api/analytics/overview` | KPI counters (10,000 jobs, 200 respondents, top skills) |
| `GET` | `/api/analytics/skill-demand` | Top demanded technical skills (filterable by category, min_count) |
| `GET` | `/api/analytics/skill-gap` | Comprehensive gap analysis (Demand %, Student %, Gap %, Priority) |
| `GET` | `/api/analytics/skill-combinations` | Top association rules (antecedent, consequent, confidence, lift) |
| `GET` | `/api/recommendations` | Evidence-based curriculum & learning priorities |
| `GET` | `/api/survey/summary` | Student survey demographics, hurdles, curriculum match |
| `GET` | `/api/jobs` | Paginated job postings list |
| `GET` | `/api/jobs/{id}` | Single job post details |
| `GET` | `/api/skills` | Controlled skills taxonomy list |
| `POST`| `/api/survey/import` | Add a new respondent entry to the database |

---

## 6. Database Schema (`skillgap.db`)

1. **`skills`**: `id`, `name`, `category`, `aliases`
2. **`jobs`**: `id`, `job_title`, `company`, `raw_text`, `cleaned_text`
3. **`job_skills`**: `job_id`, `skill_id`, `confidence_score`
4. **`survey_respondents`**: `id`, `submission_timestamp`, `current_status`, `highest_qualification`, `preferred_domains`, `primary_job_platform`, `curriculum_match`, `hiring_hurdle`, `work_mode`, `preferred_location`, `ai_impact`
5. **`survey_skills`**: `respondent_id`, `skill_id`, `proficiency_level`
6. **`skill_demand_results`**: Aggregated demand counts & frequencies
7. **`skill_gap_results`**: Calculated gap metrics and recommendation action
8. **`association_rules`**: FP-Growth itemsets, support, confidence, lift

---

## 7. Mandatory Development Rules (from `Rules.md`)

When updating this codebase, Claude **must** follow these principles:

1. **No Data Hallucination:** If a metric is not in the dataset (e.g. Salary, Location, Posting Date), show the clean `Unavailable` state. Do not invent fake statistics.
2. **Architecture Separation:**
   - React handles UI, filtering, and charts. Never embed direct database drivers in React.
   - Frontend services in `frontend/src/services/` should always maintain the graceful fallback pattern (`try { await api.get() } catch { return localData }`).
   - Python handles NLP extraction and analytics calculations.
3. **Responsive & Accessible Design:**
   - Follow the design tokens defined in `frontend/src/index.css`.
   - Maintain dark/light mode compatibility and glassmorphic UI aesthetics.
   - Mobile breakpoint is `<= 768px`.
4. **Preserve Comments & Docstrings:** Do not remove existing docstrings or academic attribution notes.

---

## 8. How to Prompt Claude for Updates (Examples)

When asking Claude for modifications, copy/paste these prompt formats:

### Example A: Add a New Chart to Frontend
> *"In `frontend/src/pages/SkillGap.jsx`, add a horizontal radar or scatter chart comparing Gap % against Priority Score using Recharts. Ensure it matches the existing styling in `index.css` and falls back gracefully if API is offline."*

### Example B: Add an API Endpoint to Python Backend
> *"In `analytics/src/api/server.py`, add a new GET endpoint `/api/analytics/domains` that queries `survey_respondents` for the distribution of `preferred_domains` and returns JSON. Update `frontend/src/services/` to fetch it."*

### Example C: Expand the NLP Skill Taxonomy
> *"In `analytics/src/taxonomy/skills_taxonomy.json`, add canonical skills for 'FastAPI', 'Next.js', and 'LangChain' under appropriate categories with regex aliases, then run `extractor.py` tests."*

### Example D: Export Data to CSV/PDF
> *"Add an 'Export Report' button on the Recommendations page (`frontend/src/pages/Recommendations.jsx`) that lets students download their custom skill learning roadmap as a formatted text or CSV file."*
