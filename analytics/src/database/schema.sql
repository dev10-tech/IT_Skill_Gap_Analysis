             -- ==============================================================================
-- Phase 9 Database Schema — IT Skill Demand and Skill Gap Analysis Platform
-- Compatible with PostgreSQL and SQLite
-- Reference: docs/Architecture.md §7
-- ==============================================================================

-- 1. Skills Taxonomy
CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    normalized_name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    aliases TEXT,
    active BOOLEAN DEFAULT TRUE
);

-- 2. Raw / Processed Jobs
CREATE TABLE IF NOT EXISTS jobs (
    id VARCHAR(50) PRIMARY KEY,
    source VARCHAR(50) DEFAULT 'Kaggle',
    query VARCHAR(100),
    title VARCHAR(200) NOT NULL,
    cleaned_title VARCHAR(200),
    description TEXT,
    cleaned_description TEXT,
    location VARCHAR(100),
    salary_min REAL,
    salary_max REAL,
    salary_currency VARCHAR(10),
    posted_date TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Extracted Job Skills (Many-to-Many with metadata)
CREATE TABLE IF NOT EXISTS job_skills (
    job_id VARCHAR(50) NOT NULL,
    skill_id INTEGER NOT NULL,
    confidence REAL DEFAULT 1.0,
    extraction_method VARCHAR(50) DEFAULT 'exact_phrase',
    PRIMARY KEY (job_id, skill_id),
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
);

-- 4. Survey Respondents (Primary Survey, anonymized per PRD & Rules.md)
CREATE TABLE IF NOT EXISTS survey_respondents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    submission_timestamp TEXT,
    current_status VARCHAR(100),
    highest_qualification VARCHAR(100),
    preferred_domains TEXT,
    primary_job_platform VARCHAR(100),
    job_post_priority VARCHAR(100),
    curriculum_match VARCHAR(100),
    hiring_hurdle VARCHAR(150),
    work_mode VARCHAR(50),
    preferred_location VARCHAR(100),
    ai_impact VARCHAR(150),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Respondent Reported Skills
CREATE TABLE IF NOT EXISTS respondent_skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    respondent_id INTEGER NOT NULL,
    skill_id INTEGER NOT NULL,
    skill_type VARCHAR(50) DEFAULT 'programming_language', -- 'programming_language' or 'modern_tool'
    FOREIGN KEY (respondent_id) REFERENCES survey_respondents(id) ON DELETE CASCADE,
    FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
);

-- 6. Analysis Runs Audit Log
CREATE TABLE IF NOT EXISTS analysis_runs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    analysis_type VARCHAR(50) NOT NULL,
    dataset_version VARCHAR(50) NOT NULL,
    taxonomy_version VARCHAR(50) NOT NULL,
    parameters_json TEXT,
    total_jobs INTEGER,
    total_survey_respondents INTEGER,
    started_at TEXT,
    completed_at TEXT,
    status VARCHAR(20) DEFAULT 'completed'
);

-- 7. Skill Demand Results (Precomputed frequency rankings)
CREATE TABLE IF NOT EXISTS skill_demand_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    analysis_run_id INTEGER,
    skill_name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    job_count INTEGER NOT NULL,
    demand_percentage REAL NOT NULL,
    rank INTEGER NOT NULL,
    FOREIGN KEY (analysis_run_id) REFERENCES analysis_runs(id)
);

-- 8. Skill Gap Analysis Results
CREATE TABLE IF NOT EXISTS skill_gap_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    analysis_run_id INTEGER,
    skill_name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    industry_demand_percentage REAL NOT NULL,
    student_skill_percentage REAL NOT NULL,
    gap_percentage REAL NOT NULL,
    priority_score REAL NOT NULL,
    status VARCHAR(50) NOT NULL,
    recommended_action TEXT,
    FOREIGN KEY (analysis_run_id) REFERENCES analysis_runs(id)
);

-- 9. Clustered Job Roles (Discovered via TF-IDF + KMeans)
CREATE TABLE IF NOT EXISTS job_roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    job_count INTEGER NOT NULL,
    job_percentage REAL NOT NULL,
    top_terms TEXT, -- JSON array of top terms
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 10. Role Skill Demand (Must-Have vs Nice-to-Have technical requirements)
CREATE TABLE IF NOT EXISTS role_skill_demand (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role_id INTEGER NOT NULL,
    skill_name VARCHAR(100) NOT NULL,
    demand_percentage REAL NOT NULL,
    skill_tier VARCHAR(50) NOT NULL, -- 'Must-Have', 'Nice-to-Have', 'Optional'
    job_frequency INTEGER NOT NULL,
    FOREIGN KEY (role_id) REFERENCES job_roles(id) ON DELETE CASCADE
);

-- Indexes for high-performance query execution
CREATE INDEX IF NOT EXISTS idx_jobs_query ON jobs(query);
CREATE INDEX IF NOT EXISTS idx_skills_category ON skills(category);
CREATE INDEX IF NOT EXISTS idx_job_roles_slug ON job_roles(slug);
CREATE INDEX IF NOT EXISTS idx_role_skill_demand_role ON role_skill_demand(role_id);
CREATE INDEX IF NOT EXISTS idx_job_skills_skill ON job_skills(skill_id);
CREATE INDEX IF NOT EXISTS idx_demand_rank ON skill_demand_results(rank);
CREATE INDEX IF NOT EXISTS idx_gap_priority ON skill_gap_results(priority_score DESC);
