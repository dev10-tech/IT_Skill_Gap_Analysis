# PRD — IT Skill Demand and Skill Gap Analysis Platform

## 1. Project Overview

**Project title:** IT Skill Demand and Skill Gap Analysis Using Job Market Data and Primary Survey Data

The system is a data-driven Job Market Intelligence and Skill Gap Analysis Platform. It combines publicly available IT job-market data with primary survey data to identify:

- the technical skills most demanded by industry;
- skills possessed and prioritized by students/job seekers;
- the gap between industry demand and student skill levels;
- relationships between skills, salary, experience and location;
- emerging and growing technologies;
- data-driven learning priorities for students.

The system is an MCA-level research and software-development project. It is not a job portal. It is an analytics and decision-support system.

---

## 2. Current Data Strategy

At project start, there is no local dataset.

The implementation MUST therefore support a public-data bootstrap workflow.

### Primary public job-data source

Use a public IT job-posting dataset as the initial historical dataset.

Recommended baseline:

- Kaggle: **IT Job Posts Descriptions**
- Approximately 10,000 job postings
- IT-related roles
- Contains job title and raw job description
- License: CC0 / Public Domain according to the dataset page

The dataset is suitable for NLP and skill extraction but does not contain every field required by the final system. Missing fields must remain NULL rather than being fabricated.

### Secondary public skill dataset

Optional enrichment/validation source:

- Kaggle: **IT Skills from Jobs**
- Contains job descriptions and associated IT/soft skills
- License: Apache 2.0 according to the dataset page

Use this dataset primarily for skill-extraction validation and benchmarking, not as a replacement for raw job-description analysis.

### Live/API source

The architecture should support **Adzuna API** as an optional live source.

The Adzuna API provides job-ad search endpoints and employment-data endpoints. An API key is required.

The application must work without an Adzuna key by using the public historical dataset.

### Important research rule

Never invent job salaries, companies, dates, locations, experience levels, or skills.

If a source does not provide a field, store NULL/unknown.

---

## 3. Problem Statement

Students and fresh graduates often choose technologies based on popularity, social media trends, or incomplete information. Existing job portals primarily help users find individual vacancies and do not provide an integrated comparison between industry skill demand, student skill levels and recruiter expectations.

This project addresses that gap by combining job-market analytics and primary survey research into one platform.

---

## 4. Research Questions

The system should help answer:

1. Which technical skills are most frequently demanded in IT job postings?
2. Which programming languages, frameworks, databases, cloud platforms and DevOps tools are most demanded?
3. Which skills appear together frequently?
4. Which skills are associated with different salary ranges when salary data is available?
5. How does skill demand vary by location?
6. How does skill demand vary by experience level?
7. Which technologies show increasing demand over time when sufficient dated data is available?
8. Which skills do students currently possess?
9. Which skills are students currently learning or planning to learn?
10. What is the observed gap between industry demand and student skill availability?
11. Which skills should students prioritize based on the measured gap and industry demand?

---

## 5. Target Users

### Student / Job Seeker
Wants to understand which technical skills to learn.

### Faculty / Researcher
Wants to study IT skill demand, trends and skill gaps.

### Recruiter / HR Professional
Wants to understand common skills and combinations requested in IT roles.

### Project Administrator
Manages datasets, data ingestion, taxonomy and analysis configuration.

---

## 6. Scope

### In scope

- Public job dataset ingestion
- Optional API ingestion
- Job-data cleaning
- Duplicate detection
- Skill extraction from job descriptions
- Skill normalization
- Skill categorization
- Frequency/demand analysis
- Salary analysis where source data exists
- Location analysis where source data exists
- Experience analysis where source data exists
- Skill co-occurrence / association analysis
- Time-trend analysis where posting dates exist
- Google Forms survey import
- Student skill analysis
- Skill-gap calculation
- Dashboard and filters
- Data-driven recommendations
- Exportable analysis results
- REST API
- React dashboard

### Out of scope for the first version

- Job application functionality
- Resume submission
- Automated hiring decisions
- Candidate rejection/ranking for employers
- Guaranteed career or salary predictions
- Scraping websites that prohibit automated access
- LLM-dependent skill extraction as the only extraction method
- Real-time job alerts

---

## 7. Functional Requirements

### FR-01 Data Import

The system shall import job data from:

1. CSV/Excel datasets;
2. supported public datasets;
3. optional Adzuna API.

### FR-02 Data Validation

The system shall validate:

- required identifiers;
- job title;
- job description;
- salary values;
- dates;
- location;
- source.

Invalid records shall be logged rather than silently discarded.

### FR-03 Data Cleaning

The Python data pipeline shall:

- remove exact duplicates;
- normalize whitespace;
- remove HTML where appropriate;
- normalize salary formats;
- normalize dates;
- standardize locations;
- preserve original raw descriptions.

### FR-04 Skill Extraction

The NLP pipeline shall extract technical skills from job descriptions.

The first implementation shall use:

- controlled skill taxonomy;
- phrase matching;
- aliases/synonyms;
- regex where appropriate;
- token/phrase normalization.

TF-IDF may be used to identify important terms, but TF-IDF output must not automatically be treated as a verified technical skill.

### FR-05 Skill Taxonomy

Skills shall be categorized into groups such as:

- Programming Languages
- Web Development
- Backend
- Frontend
- Mobile
- Databases
- Cloud
- DevOps
- Data Engineering
- Data Science
- AI/ML
- Testing/QA
- Cybersecurity
- Big Data
- Tools/Platforms

### FR-06 Job Demand Analysis

The system shall calculate:

- skill occurrence count;
- skill percentage of relevant jobs;
- ranking;
- category distribution;
- role-wise demand.

### FR-07 Skill Combination Analysis

The system shall identify frequently co-occurring skills.

Example:

Java + Spring Boot + SQL

The implementation may use association-rule mining such as Apriori after the basic co-occurrence analysis works.

### FR-08 Salary Analysis

Where valid salary information exists, calculate:

- minimum salary;
- maximum salary;
- average/median salary;
- salary by experience;
- salary by location;
- salary by skill.

The system must display the number of observations behind salary statistics.

### FR-09 Survey Import

The system shall import Google Forms responses through CSV export.

Survey fields should include:

- education;
- experience;
- role;
- location;
- skills possessed;
- skill level;
- skills being learned;
- desired skills;
- perceived industry demand.

Recruiter questions may be stored separately from student questions.

### FR-10 Skill Gap Analysis

For each comparable skill:

`Industry Demand % = jobs requiring skill / eligible jobs × 100`

`Student Skill % = respondents possessing skill / eligible respondents × 100`

Initial gap metric:

`Skill Gap = Industry Demand % - Student Skill %`

The dashboard must clearly label this as an observed comparison, not a causal or employment-probability measure.

### FR-11 Recommendation

Recommendations shall prioritize skills using measurable evidence such as:

- industry demand;
- skill gap;
- trend growth where available;
- skill category;
- data confidence / sample size.

A simple first scoring model:

`Priority Score = normalized demand × 0.50 + normalized gap × 0.35 + normalized trend × 0.15`

If trend data is unavailable, re-normalize the available components instead of fabricating trend values.

### FR-12 Dashboard

The dashboard shall contain:

1. Overview
2. Skill Demand
3. Skill Gap
4. Salary Analysis
5. Location Analysis
6. Skill Combinations
7. Trends
8. Recommendations
9. Data Sources / Methodology

---

## 8. Non-Functional Requirements

### Performance

- Dashboard APIs should normally respond within a few seconds for normal analytical queries.
- Large analytical jobs should be precomputed rather than recalculated on every page load.

### Reliability

- Failed imports must generate readable error logs.
- Partial imports must not corrupt existing validated data.

### Reproducibility

Every analysis should be reproducible from:

- source dataset;
- cleaning version;
- taxonomy version;
- analysis parameters.

### Security

- API keys must be stored in environment variables.
- Never commit secrets.
- Survey personal information must be minimized.
- Do not expose raw respondent identifiers in the public dashboard.

### Maintainability

- Java backend and Python analytics modules must have clear interfaces.
- Frontend must not contain analytical business logic.
- Configuration must not be hard-coded where environment variables are appropriate.

---

## 9. Success Criteria

The first complete version is successful when it can:

- import a public job dataset;
- clean and validate it;
- extract normalized technical skills;
- calculate top skill demand;
- analyze at least one additional dimension such as location or experience when data exists;
- import survey data;
- calculate skill gaps;
- show the results through a React dashboard;
- provide evidence-based recommendations;
- explain data limitations and sources.

---

## 10. Research Integrity

The system must distinguish:

- observed data;
- calculated statistics;
- model predictions;
- recommendations.

The application must never present a correlation as causation.

Synthetic data may be used only for UI/development testing and must be clearly labeled as synthetic. It must not be mixed with real research results.

---

## 11. Expected Final Outcome

A working web-based Job Market Intelligence and Skill Gap Analysis Platform that combines:

**Public job data + NLP + statistical analysis + data mining + primary survey + skill-gap analysis + interactive dashboard + recommendations.**
