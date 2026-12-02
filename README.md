# IT Skill Demand and Skill Gap Analysis

> **MCA Research Project** — Combines public IT job-market data with primary survey data to identify
> in-demand technical skills, skill gaps between industry and students, and data-driven learning priorities.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Repository Structure](#repository-structure)
3. [Current Implementation Status](#current-implementation-status)
4. [Frontend Setup and Running](#frontend-setup-and-running)
5. [Analytics Pipeline (Python)](#analytics-pipeline-python)
6. [Documentation](#documentation)
7. [Development Roadmap](#development-roadmap)
8. [Dataset Notes](#dataset-notes)

---

## Project Overview

This system is a **Job Market Intelligence and Skill Gap Analysis Platform** that answers:

- Which technical skills are most demanded in IT job postings?
- Which skills do students currently possess?
- What is the measurable gap between industry demand and student skill availability?
- Which skills should students prioritize based on evidence?

**Stack:** React · Spring Boot · Python · PostgreSQL

---

## Repository Structure

```
ITskillGapAnalysis/
│
├── docs/                        # Project documentation
│   ├── PRD.md                   # Product requirements
│   ├── Architecture.md          # System architecture
│   ├── Design.md                # UI/UX design system
│   ├── Phases.md                # Development phases
│   ├── Rules.md                 # AI/development rules
│   └── Memory.md                # Implementation log
│
├── analytics/                   # Python data pipeline
│   ├── requirements.txt
│   └── src/
│       ├── ingestion/           # Dataset loading and inspection
│       ├── cleaning/            # Text and data cleaning
│       ├── taxonomy/            # Skill taxonomy (Phase 3 — in progress)
│       ├── pipeline.py          # End-to-end pipeline runner
│       └── validation.py        # Data validation
│
├── frontend/                    # React analytics dashboard (Phase 11 preview)
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── config/              # Axios API config (api.js)
│       ├── data/                # Mock data (mockData.js)
│       ├── services/            # API service layer (one per page)
│       ├── components/
│       │   ├── layout/          # Sidebar, Header, PageContainer
│       │   └── common/          # KpiCard, DemoBanner, EmptyState, etc.
│       ├── charts/              # Recharts chart components
│       └── pages/               # All 9 dashboard pages
│
├── data/                        # Datasets — large files excluded from Git
│   ├── README.md                # How to obtain datasets
│   ├── dataset_metadata.json    # Source and license info
│   ├── raw/                     # ⚠ Raw CSVs — not committed (see .gitignore)
│   └── processed/
│       └── data_quality_report.json
│
└── .gitignore
```

> **Note:** `data/raw/JobsDataset.csv` and `data/processed/jobs_clean.csv` are excluded from
> version control because they exceed GitHub's file size limits. See [Dataset Notes](#dataset-notes).

---

## Current Implementation Status

| Phase | Description | Status |
|-------|-------------|--------|
| Phase 0 | Project setup and documentation | ✅ Complete |
| Phase 1 | Public data acquisition | ✅ Complete |
| Phase 2 | Python data pipeline (clean, validate, deduplicate) | ✅ Complete |
| Phase 3 | Skill taxonomy | ✅ Complete |
| Phase 4 | NLP skill extraction | ✅ Complete |
| Phase 5 | Exploratory data analysis | ✅ Complete |
| Phase 6 | Advanced analytics | ✅ Complete |
| Phase 7 | Primary survey | ✅ Complete |
| Phase 8 | Skill gap analysis | ✅ Complete |
| Phase 9 | Relational database (SQLite/PostgreSQL schema & data mart) | ✅ Complete |
| Phase 10 | REST API Backend (Server & endpoints per Architecture.md §8) | ✅ Complete |
| Phase 11 | React interactive analytics dashboard | ✅ Complete |
| Phase 12 | Full end-to-end integration (Database + REST API + Frontend) | ✅ Complete |

---

## Frontend Setup and Running

The React dashboard is located in the `frontend/` directory.
It currently runs with **demo/mock data** and does not require the backend or database.

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

Verify:

```bash
node --version    # should be v18+
npm --version
```

### Install Dependencies

```bash
cd frontend
npm install
```

This installs:
- **React 19** — UI framework
- **React Router v7** — client-side routing
- **Recharts** — chart library
- **Axios** — HTTP client (ready for Spring Boot integration)

### Run Development Server

```bash
npm run dev
```

Opens at: **http://localhost:5173/**

The terminal will show:

```
VITE v8.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

### Available Pages

| Route | Page | Data State |
|-------|------|------------|
| `/` | Dashboard | 🟡 Demo data |
| `/skill-demand` | Skill Demand | 🟡 Demo data |
| `/skill-gap` | Skill Gap | 🟡 Demo data |
| `/salary` | Salary Analysis | 🔵 Unavailable (dataset lacks salary fields) |
| `/location` | Location Analysis | 🔵 Unavailable (dataset lacks location fields) |
| `/skill-combinations` | Skill Combinations | 🟡 Demo data |
| `/trends` | Trends | 🔵 Unavailable (dataset lacks posting dates) |
| `/recommendations` | Recommendations | 🟡 Demo data |
| `/methodology` | Methodology | 📋 Static research info |

### Other npm Scripts

```bash
npm run build      # Production build → frontend/dist/
npm run preview    # Preview the production build locally
npm run lint       # Lint with oxlint
```

### Environment Variables (Optional)

To point the frontend at a real Spring Boot backend (Phase 10+), create `frontend/.env.local`:

```env
VITE_API_URL=http://localhost:8080
```

The default is `http://localhost:8080`. All service files in `src/services/` are structured
to swap from mock data to real API calls in one line per service — see the commented-out
`api.get()` calls inside each file.

### API Service Abstraction

All API calls are centralized in `src/services/`. Example of the swap pattern:

```js
// src/services/skillDemandService.js

// Currently (demo):
export async function getSkillDemand(filters = {}) {
  return mockSkillDemandData;     // ← remove this line
}

// After Phase 10 (real API):
export async function getSkillDemand(filters = {}) {
  return await api.get('/api/analytics/skill-demand', { params: filters }); // ← uncomment
}
```

---

## Analytics Pipeline (Python)

### Prerequisites

- Python 3.10 or later
- The raw dataset placed at `data/raw/JobsDataset.csv` (see [Dataset Notes](#dataset-notes))

### Setup

```bash
cd analytics
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS/Linux
source .venv/bin/activate

pip install -r requirements.txt
```

### Run Pipeline

```bash
python src/pipeline.py
```

Output files written to `data/processed/`.

### Run Tests

```bash
pytest tests/ -v
```

---

## Documentation

Read in this order before contributing:

| File | Purpose |
|------|---------|
| `docs/PRD.md` | Product requirements, research questions, scope |
| `docs/Architecture.md` | System architecture, REST API design, DB schema |
| `docs/Rules.md` | Mandatory development rules for AI and human contributors |
| `docs/Phases.md` | Phase-by-phase implementation plan with task checklists |
| `docs/Design.md` | UI design system, color palette, component structure |
| `docs/Memory.md` | Current implementation state, decisions, test status |

---

## Development Roadmap

```
Public Dataset (Kaggle CC0 — 10,000 IT job postings)
    ↓
Python Pipeline (clean · validate · deduplicate)    ← Phase 2 ✅
    ↓
Skill Taxonomy (canonical skill dictionary)          ← Phase 3 🔄
    ↓
NLP Skill Extraction (phrase match · aliases)        ← Phase 4
    ↓
Advanced Analytics (frequency · co-occurrence)       ← Phase 6
    ↓
Primary Survey (Google Forms)                        ← Phase 7
    ↓
Skill Gap Analysis                                   ← Phase 8
    ↓
PostgreSQL + Spring Boot API                         ← Phase 9–10
    ↓
React Dashboard (full integration)                   ← Phase 12
```

---

## Dataset Notes

The following large files are **excluded from Git** (see `.gitignore`) but are required locally:

| File | Size | Purpose |
|------|------|---------|
| `data/raw/JobsDataset.csv` | ~37 MB | Raw Kaggle dataset |
| `data/processed/jobs_clean.csv` | ~112 MB | Cleaned pipeline output |

### How to Obtain the Dataset

1. Go to [IT Job Posts Descriptions on Kaggle](https://www.kaggle.com/datasets/georgepapachristou/it-job-posts-descriptions)
2. Download `JobsDataset.csv`
3. Place it at `data/raw/JobsDataset.csv`
4. Run `python analytics/src/pipeline.py` to generate `data/processed/jobs_clean.csv`

**License:** CC0: Public Domain — see `data/dataset_metadata.json` for full source attribution.

> ⚠ **Research integrity:** Salary, location, company, experience, and posting date fields
> are **not available** in this dataset. These are displayed as unavailable in the dashboard
> rather than fabricated. See `docs/Rules.md §3` for the no-fabrication rule.

---

*For questions about the research methodology, see `docs/PRD.md` and `docs/Methodology` page in the dashboard.*
