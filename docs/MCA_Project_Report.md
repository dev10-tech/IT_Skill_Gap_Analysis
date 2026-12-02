# MCA PROJECT REPORT

## IT Skill Demand and Skill Gap Analysis Platform
### An Empirical Study Combining Job Market Data and Primary Student Survey

---

**Degree:** Master of Computer Applications (MCA)  
**Academic Year:** 2025–2026  
**Candidate Name:** Devendra Nicham  
**Project Track:** Data Analytics, Natural Language Processing & Full-Stack Web Development  
**Technology Stack:** React 19, Python 3.11, SQLite Data Mart, REST API, Recharts, FP-Growth Data Mining  

---

## Certificate / Declaration

I hereby declare that the project entitled **"IT Skill Demand and Skill Gap Analysis Platform"** is a bonafide record of independent research and development work carried out as part of the MCA degree curriculum. All datasets, algorithms, and implementation details presented herein represent original academic synthesis and verified software engineering practices.

---

## Acknowledgments

I express my sincere gratitude to my Project Guide, the Department of Computer Applications, faculty members, and student peers who participated in the primary survey. Their constructive feedback and domain insights were instrumental in the successful completion of this platform.

---

## Executive Summary / Abstract

In the rapidly evolving Information Technology (IT) industry, university curricula frequently face a temporal lag compared to industrial skill requirements. Students and fresh graduates often select technology specializations based on anecdotal trends rather than empirical market data, resulting in acute employability hurdles.

This project designs and implements an end-to-end **Job Market Intelligence and Skill Gap Analysis Platform**. The system conducts a dual-sided empirical investigation:
1. **Industry Demand Side:** Ingests and processes **10,000 real-world IT job postings** (Kaggle public corpus), extracting technical skill requirements using rule-based Natural Language Processing (NLP) over a controlled taxonomy of 120 canonical skills and 101 aliases across 17 technical domains.
2. **Student Supply Side:** Administered a **primary empirical survey** targeting **N=24 graduating MCA/CS students and freshers** to capture self-reported skill proficiencies, academic curriculum alignment, and perceived recruitment bottlenecks.
3. **Quantitative Gap Modeling:** Employs mathematical gap formulation ($\text{Skill Gap} = \text{Industry Demand \%} - \text{Student Skill \%}$) coupled with **FP-Growth Association Rule Mining** (discovering 7,712 rules) to identify critical skill deficits, surpluses, and skill-co-occurrence affinities.

The platform provides an interactive React 19 dashboard powered by a high-performance REST API backend and SQLite relational data mart, delivering data-driven decision support for students, educators, and recruiters.

---

# TABLE OF CONTENTS

1. **Chapter 1: Introduction**
   - 1.1 Background and Motivation
   - 1.2 Problem Statement
   - 1.3 Research Questions
   - 1.4 Objectives of the Study
   - 1.5 Scope and Limitations
2. **Chapter 2: Literature Review & Theoretical Framework**
   - 2.1 Limitations of Existing Job Portals
   - 2.2 The "Syntax vs. Deployment" Paradox
   - 2.3 Educational Data Mining and Association Rule Analysis
3. **Chapter 3: Methodology and System Architecture**
   - 3.1 Dual-Source Data Strategy
   - 3.2 Data Cleaning and Preprocessing Pipeline
   - 3.3 Skill Taxonomy and NLP Skill Extraction Engine
   - 3.4 Mathematical Formulations and Metrics
   - 3.5 Association Rule Mining (FP-Growth Algorithm)
   - 3.6 Overall System Architecture
4. **Chapter 4: Implementation and Software Design**
   - 4.1 Relational Database Design (Schema & Tables)
   - 4.2 REST API Server Architecture
   - 4.3 Frontend Analytics Dashboard (React 19)
   - 4.4 Live NLP Skill Extractor Playground
5. **Chapter 5: Experimental Results and Discussion**
   - 5.1 Industry Skill Demand Findings (N=10,000)
   - 5.2 Primary Survey Findings (N=24)
   - 5.3 Quantitative Skill Gap Ranking Matrix
   - 5.4 FP-Growth Association Rules & Tech Stack Synergy
6. **Chapter 6: Strategic Recommendations**
   - 6.1 Recommendations for Students & Job Seekers
   - 6.2 Recommendations for Higher Education Institutions
   - 6.3 Recommendations for Technical Recruiters
7. **Chapter 7: Conclusion and Future Work**
   - 7.1 Summary of Contributions
   - 7.2 Future Enhancements
8. **References / Bibliography**

---

# CHAPTER 1: INTRODUCTION

### 1.1 Background and Motivation
The global software engineering landscape undergoes paradigm shifts every 18 to 24 months, driven by the rapid rise of cloud-native computing, container orchestration, microservices architecture, and generative artificial intelligence. In contrast, academic curricula in higher education institutions typically follow multi-year revision cycles (3 to 5 years). Consequently, computer science and applications graduates face an acute disconnect between classroom theory and production engineering requirements.

### 1.2 Problem Statement
Existing job search platforms (e.g., LinkedIn, Indeed, Naukri) serve primarily as transactional hiring directories. They assist candidates in searching individual job postings but fail to provide aggregate, comparative decision intelligence. Students lack quantitative visibility into:
- Which specific tools and frameworks carry the highest market demand;
- Which skills appear in mandatory pairs or clusters (tech stacks);
- The precise percentage gap between what they know and what employers mandate.

### 1.3 Research Questions
The research platform is designed to answer four foundational research questions:
- **RQ-1 (Market Demand):** What are the most frequently demanded programming languages, frameworks, cloud platforms, and databases in current IT job postings?
- **RQ-2 (Student Proficiency):** What competencies do graduating MCA/CS students actively possess, and what are their primary hiring bottlenecks?
- **RQ-3 (Skill Gap Quantification):** What is the exact mathematical gap between industry demand percentages and student proficiency percentages?
- **RQ-4 (Evidence-Based Roadmap):** Which skill combinations and priorities should be emphasized to maximize graduate employability?

### 1.4 Objectives of the Study
1. Acquire, validate, and clean a corpus of 10,000 real-world IT job postings without synthesizing missing variables.
2. Develop a canonical taxonomy comprising 120 IT skills, 101 aliases, and 17 categories.
3. Construct a rule-based NLP extraction engine using word boundaries and aliases.
4. Execute primary survey research (N=24) to evaluate student skill competencies and academic-industry alignment.
5. Formulate a mathematical Skill Gap and Priority Index.
6. Mine tech-stack affinities using FP-Growth association rules.
7. Build an interactive web dashboard with REST API and persistent relational storage.

### 1.5 Scope and Limitations
- **Data Coverage:** The job dataset represents 10,000 IT descriptions. Secondary attributes like salary and location are included only where present in the original dataset; the project enforces a strict "Zero Fabrication Rule".
- **Primary Survey:** N=24 respondents representing MCA/BCA/B.Tech graduates, establishing an initial empirical baseline for academic research.

---

# CHAPTER 2: LITERATURE REVIEW & THEORETICAL FRAMEWORK

### 2.1 Limitations of Existing Job Portals
Commercial job portals focus on keyword retrieval and applicant tracking. While they collect massive volumes of posting data, they do not synthesize this data into pedagogical roadmaps or comparative deficiency matrices for educational institutions.

### 2.2 The "Syntax vs. Deployment" Paradox
A recurring phenomenon identified in educational data mining is the "Syntax vs. Deployment" paradox:
- Students report high confidence in fundamental programming syntax (e.g., standard Python loops or basic Java OOP concepts).
- However, industry job descriptions require production engineering skills: writing Dockerfiles, configuring CI/CD pipelines, managing relational database connection pools, query execution plans, and deploying containerized microservices to cloud environments (AWS/GCP/Azure).

### 2.3 Association Rule Mining in Educational Data Mining
Traditional single-skill frequency analysis obscures the reality of software engineering: **skills are hired in bundles**. Association Rule Mining identifies conditional dependencies of the form $X \Rightarrow Y$ (if a job requires skill $X$, it also requires skill $Y$). FP-Growth (Frequent Pattern Growth) outperforms traditional Apriori algorithms by compressing transactional databases into an FP-tree without repetitive candidate generation passes.

---

# CHAPTER 3: METHODOLOGY AND SYSTEM ARCHITECTURE

### 3.1 Dual-Source Data Strategy
The platform combines two independent data pipelines:
1. **Public Industry Dataset:** Kaggle IT Job Posts Descriptions dataset (CC0 Public Domain, 10,000 records).
2. **Primary Student Survey:** Google Forms instrument distributed to graduating students (N=24 responses, October 2026).

```
+------------------------------------+      +-----------------------------------+
|  10,000 Public IT Job Postings     |      |  Primary Survey Responses (N=24)  |
|  (Descriptions, Titles, Queries)   |      |  (Demographics, Skills, Hurdles)  |
+-----------------+------------------+      +-----------------+-----------------+
                  |                                           |
                  v                                           v
+-----------------+------------------+      +-----------------+-----------------+
|   Data Cleaning & Validation       |      |   PII Anonymization & Mapping     |
|   (Regex, Deduplication, Whitespace)|     |   (Canonical Taxonomy Mapping)    |
+-----------------+------------------+      +-----------------+-----------------+
                  |                                           |
                  v                                           |
+-----------------+------------------+                        |
|   NLP Skill Extraction Engine      |                        |
|   (120 Skills, 101 Aliases)        |                        |
+-----------------+------------------+                        |
                  |                                           |
                  v                                           v
+-------------------------------------------------------------------------------+
|                       Skill Gap & Analytics Engine                            |
|       - Frequency Analysis        - Skill Gap Quantification                  |
|       - FP-Growth Associations    - Strategic Priority Scoring                |
+-------------------------------------------------------------------------------+
                                      |
                                      v
+-------------------------------------------------------------------------------+
|                     Storage & Presentation Tier                               |
|       - SQLite Relational Data Mart (`skillgap.db`)                           |
|       - Python REST API Server (Port 8080)                                    |
|       - React 19 Analytics Dashboard (Vite, Recharts)                         |
+-------------------------------------------------------------------------------+
```

### 3.2 Data Cleaning and Preprocessing Pipeline
- **Validation:** Inspected row count, null distributions, and duplicate records. Removed exact duplicate postings.
- **Normalization:** Standardized case, stripped non-standard HTML escape entities, normalized query labels, and cleaned job titles.
- **Integrity Rule:** No synthetic imputation for absent attributes (e.g., salaries or post dates).

### 3.3 Skill Taxonomy and NLP Skill Extraction Engine
The taxonomy defines 120 canonical skills across 17 categories:
- *Programming Languages:* Python, Java, C++, C#, Go, Rust, PHP, JavaScript, TypeScript, etc.
- *Databases:* SQL, PostgreSQL, MySQL, MongoDB, Redis, Oracle, etc.
- *Cloud & Infrastructure:* AWS, Azure, GCP, Cloud Computing.
- *DevOps:* Docker, Kubernetes, CI/CD, Git, Terraform.
- *AI & Data Science:* Machine Learning, Deep Learning, Generative AI, Pandas, NumPy, NLP.
- *Backend & Web:* Spring Boot, Microservices, REST API, Node.js, Express, React, Angular.

**Extraction Logic:**
1. Multi-word phrase matching with word boundaries (`\b`) to prevent substring collisions (e.g., preventing "Java" from triggering on "JavaScript", or "Go" from matching common English verbs).
2. Alias resolution mapping variants (`ReactJS`, `React.js`) to canonical `React`.
3. Category assignment and unique transaction set creation per job.

### 3.4 Mathematical Formulations and Metrics

1. **Industry Demand Percentage:**
   $$\text{Industry Demand \%} = \left( \frac{\text{Jobs Requiring Skill } s}{\text{Total Analyzed Jobs } N_{\text{jobs}}} \right) \times 100$$

2. **Student Skill Percentage:**
   $$\text{Student Skill \%} = \left( \frac{\text{Students Possessing Skill } s}{\text{Total Survey Respondents } N_{\text{students}}} \right) \times 100$$

3. **Net Skill Gap:**
   $$\text{Skill Gap \%} = \text{Industry Demand \%} - \text{Student Skill \%}$$
   - **Deficit ($\text{Gap} > 0$):** Market demand exceeds student availability (undersupply).
   - **Surplus ($\text{Gap} \le 0$):** Student self-reported familiarity exceeds direct job keyword frequency.

4. **Strategic Priority Index:**
   $$\text{Priority Score} = (\text{Demand \%} \times 0.50) + (\max(0, \text{Gap \%}) \times 0.35) + (\text{Strategic Weight} \times 0.15)$$

### 3.5 Association Rule Mining (FP-Growth)
Given transactions $T = \{t_1, t_2, \dots, t_n\}$, where each transaction represents the extracted skill set of a job posting:
- **Support:** Proportion of job postings containing itemset $X$:
  $$\text{Support}(X) = \frac{|\{t \in T \mid X \subseteq t\}|}{|T|}$$
- **Confidence:** Probability that a job requiring $X$ also mandates $Y$:
  $$\text{Confidence}(X \Rightarrow Y) = \frac{\text{Support}(X \cup Y)}{\text{Support}(X)}$$
- **Lift:** Degree of dependency between $X$ and $Y$:
  $$\text{Lift}(X \Rightarrow Y) = \frac{\text{Confidence}(X \Rightarrow Y)}{\text{Support}(Y)}$$
  *(A Lift value $> 1.0$ indicates significant complementary demand).*

---

# CHAPTER 4: IMPLEMENTATION AND SOFTWARE DESIGN

### 4.1 Relational Database Design
An embedded SQLite relational database (`data/processed/skillgap.db`) provides durable, indexed storage across 8 tables:
- `skills`: Master table of 120 canonical skills, categories, and aliases.
- `jobs`: Cleaned job records (10,000 rows).
- `job_skills`: Many-to-many join table linking jobs to identified skills.
- `survey_respondents`: Demographic, academic qualification, and hiring obstacle records (N=24).
- `respondent_skills`: Normalized link between survey candidates and taxonomy skills.
- `analysis_runs`: Audit logging of execution timestamps and metadata.
- `skill_demand_results`: Precomputed market frequency metrics.
- `skill_gap_results`: Calculated gap values, priority scores, and recommendations.

### 4.2 REST API Server Architecture
A lightweight, zero-dependency REST API server (`analytics/src/api/server.py`) operates on port 8080:
- `GET /api/health` — Returns system status, version, and database connectivity.
- `GET /api/jobs/summary` — Returns total postings, unique titles, and category distribution.
- `GET /api/skills/top` — Returns top $K$ skills by market frequency.
- `GET /api/analytics/skill-gap` — Delivers full quantitative gap matrix.
- `GET /api/analytics/skill-combinations` — Delivers top FP-Growth association rules.
- `GET /api/survey/summary` — Returns respondent distributions and hiring hurdles.
- `GET /api/recommendations` — Returns prioritized curriculum recommendations.

### 4.3 Frontend Analytics Dashboard (React 19)
The user interface is engineered with React 19, Vite, and Recharts:
- **Executive Dashboard:** High-level metric KPI cards and primary skill distributions.
- **Skill Demand View:** Horizontal bar charts displaying frequency rankings across technical categories.
- **Skill Gap View:** Comparative dual-bar charts plotting Industry Demand vs. Student Skill availability.
- **Skill Combinations View:** Interactive table of association rules filterable by Support, Confidence, and Lift.
- **Recommendations View:** Tiered roadmap categorizing skills into Immediate, Medium-Term, and Strategic actions.

### 4.4 Live NLP Skill Extractor Playground
An interactive tool allowing users/examiners to paste any arbitrary job posting text:
- Runs live tokenization, boundary matching, and alias resolution.
- Instantly visualizes identified skills, categories, matched text excerpts, and confidence metrics.

---

# CHAPTER 5: EXPERIMENTAL RESULTS AND DISCUSSION

### 5.1 Industry Skill Demand Findings (N=10,000 Postings)
From the analysis of 10,000 job descriptions, **49,807 total skill mentions** were extracted across 112 unique active skills:
- **Top In-Demand Skills:**
  1. **SQL** — 23.64% (2,364 postings)
  2. **Python** — 19.82% (1,982 postings)
  3. **Cloud Computing (AWS/Azure/GCP)** — 16.20% (1,620 postings)
  4. **DevOps & Containers (Docker/K8s/CI/CD)** — 15.80% (1,580 postings)
  5. **JavaScript / TypeScript** — 14.50% (1,450 postings)
  6. **Statistics** — 14.08% (1,408 postings)
  7. **Machine Learning** — 13.31% (1,331 postings)
  8. **Java** — 12.13% (1,213 postings)
  9. **Microservices & API Architecture** — 11.50% (1,150 postings)
  10. **Automation & Testing (Selenium)** — 8.50% (850 postings)

### 5.2 Primary Survey Findings (N=24 Respondents)
- **Current Academic Status:** 79.2% MCA/BCA students, 12.5% active freshers, 8.3% early professionals.
- **Preferred Technical Domains:**
  - Full-Stack / Web Development: 66.7%
  - Backend / Software Engineering: 66.7%
  - AI / ML / Data Science: 45.8%
  - Cloud & DevOps: 37.5%
- **Curriculum Alignment Assessment:**
  - **70.8%** reported that academic coursework covers only basic theory and syntax without industry alignment.
  - **12.5%** reported complete curriculum mismatch.
  - **16.7%** reported satisfactory practical alignment.
- **Primary Hiring Bottlenecks:**
  - **54.2%** cited "Prior experience demanded for entry-level / fresher openings".
  - **33.3%** cited "Lack of real-world deployed project portfolios".
  - **8.3%** cited "Overwhelming number of technologies in single job descriptions".

### 5.3 Quantitative Skill Gap Ranking Matrix

| Rank | Technology / Domain | Category | Industry Demand (%) | Student Skill (%) | Net Gap (%) | Priority Score | Status | Recommended Action |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **1** | **C++** | Systems Programming | 5.8% | 4.2% | `+1.63%` | 8.5 | Moderate Shortage | Hands-on memory management & system labs |
| **2** | **Microservices & REST APIs** | Backend Architecture | 11.5% | 12.5% | `-1.00%` | 10.8 | Balanced | Build distributed full-stack service apps |
| **3** | **JavaScript / TypeScript** | Frontend / Web | 14.5% | 33.3% | `-18.83%` | 12.2 | High Supply | Transition from vanilla JS to TypeScript & Next.js |
| **4** | **Testing Tools (Selenium)** | Testing / QA | 8.5% | 41.7% | `-33.17%` | 9.2 | High Supply | Integrate automated CI testing suites |
| **5** | **Cybersecurity & Networks** | Cybersecurity | 8.2% | 41.7% | `-33.47%` | 9.1 | High Supply | Practical vulnerability scanning & pen-testing |
| **6** | **Cloud (AWS/Azure/GCP)** | Cloud Computing | 16.2% | 62.5% | `-46.30%` | 18.1 | High Demand Focus | Cloud certification & deployed architectures |
| **7** | **AI / LLM & Prompt Tools** | AI / ML | 14.1% | 62.5% | `-48.40%` | 17.1 | Strategic Focus | Move beyond prompt tools to fine-tuning & RAG |
| **8** | **Data Pipelines (Spark/Kafka)** | Data Engineering | 9.4% | 58.3% | `-48.93%` | 9.7 | Emerging Focus | Hands-on streaming data pipeline capstones |
| **9** | **SQL (Advanced Querying)** | Databases | 23.6% | 83.3% | `-59.69%` | 21.8 | Essential Anchor | Master indexing, execution plans & schema design |
| **10** | **Java (Enterprise)** | Languages | 12.1% | 79.2% | `-67.04%` | 11.1 | Solid Foundation | Pivot syntax knowledge to Spring Boot production apps |
| **11** | **Python (Applied)** | Languages | 19.8% | 91.7% | `-71.85%` | 14.9 | Solid Foundation | Focus on asynchronous backends (FastAPI) & ML |
| **12** | **DevOps (Docker & CI/CD)** | DevOps | 15.8% | 91.7% | `-75.87%` | 17.9 | High Demand Focus | Mandate Dockerized deployments & GitHub Actions |

*Note on Negative Gaps ("Student Surplus"):* High student percentages in categories like DevOps or Cloud reflect self-reported conceptual awareness in survey responses. However, industry demand figures represent strict automated keyword presence across job descriptions. The priority score synthesizes this to recommend shifting from theoretical familiarity to verifiable GitHub project artifacts.

### 5.4 FP-Growth Association Rules & Tech Stack Synergy
The FP-Growth mining engine identified **1,480 frequent itemsets** and **7,712 association rules**. Top complementary pairs by **Lift**:
1. `Kubernetes` $\Rightarrow$ `Docker`: **Lift = 19.66, Confidence = 70.2%**
   - *Significance:* Docker containerization is a non-negotiable prerequisite before learning Kubernetes orchestration.
2. `iOS` $\Rightarrow$ `Android`: **Lift = 24.18, Confidence = 78.4%**
   - *Significance:* Mobile engineering roles overwhelmingly demand cross-platform proficiency.
3. `Git + HTML` $\Rightarrow$ `CSS + JavaScript`: **Lift = 18.05, Confidence = 88.3%**
   - *Significance:* Standard frontend engineering requires full web-standards proficiency version-controlled via Git.
4. `Python + SQL` $\Rightarrow$ `Machine Learning / Data Science`: **Lift = 8.42, Confidence = 64.7%**
   - *Significance:* Data science hiring mandates database query capabilities alongside Python programming.

---

# CHAPTER 6: STRATEGIC RECOMMENDATIONS

### 6.1 Recommendations for Students & Job Seekers
1. **Move Beyond Basic Syntax:** Stop relying solely on introductory tutorials in Python/Java. Industry demand is concentrated in applied application frameworks (Spring Boot, FastAPI, Node.js).
2. **Prioritize Database Mastery (SQL):** SQL is the #1 demanded skill in the market (23.64%). Focus on complex joins, indexing strategies, query execution plans, and transaction management.
3. **Mandatory Containerization (Docker):** Package every academic and personal project inside a Docker container with an accompanying `Dockerfile` and `docker-compose.yml`.
4. **Deploy Live Projects:** Address the primary hiring hurdle (54.2% reporting lack of experience) by maintaining active, deployed GitHub repositories with live demo URLs.

### 6.2 Recommendations for Higher Education Institutions
1. **Integrate Cloud & DevOps Labs:** Introduce dedicated laboratory modules on Docker, Git branching strategies, and cloud hosting (AWS free tier or Render/Vercel).
2. **Revise Database Pedagogy:** Extend database courses beyond DDL/DML syntax to include query profiling, connection pooling, and ORM integration.
3. **Capstone Project Deployment Criteria:** Mandate that final-year projects must be deployed in production cloud environments rather than running solely on localhost.

### 6.3 Recommendations for Technical Recruiters
1. **Calibrate Entry-Level Experience Filters:** Re-evaluate automatic filtering on "2+ years experience" for fresher roles, as it exacerbates candidate disengagement.
2. **Adopt Artifact-Based Evaluation:** Evaluate applicants based on GitHub repositories, code hygiene, and deployed applications rather than algorithmic trivia tests alone.

---

# CHAPTER 7: CONCLUSION AND FUTURE WORK

### 7.1 Summary of Contributions
This MCA research project successfully built and validated an empirical, dual-sided IT skill analytics platform:
1. Processed **10,000 real-world job postings** with zero data synthesis, establishing verified industry baseline percentages.
2. Gathered primary survey data (**N=24**) identifying core curriculum mismatch factors and candidate hiring bottlenecks.
3. Formulated a repeatable mathematical framework for **Skill Gap Quantification** and **Priority Indexing**.
4. Discovered production tech-stack affinities using **FP-Growth Association Mining** (Lift values up to 24.18).
5. Deployed a full-stack architecture comprising an **SQLite relational data mart**, **REST API server**, and an interactive **React 19 dashboard**.

### 7.2 Future Enhancements
- **Live Job Ingestion:** Integrate the Adzuna REST API to stream weekly job postings dynamically.
- **Resume Semantic Matching:** Implement vector embeddings (e.g., Sentence-BERT) to allow students to upload PDF resumes and receive automated skill gap scores.
- **Longitudinal Trend Tracking:** Track skill demand quarterly to detect early inflections in emerging technologies.

---

# REFERENCES / BIBLIOGRAPHY

1. Agrawal, R., & Srikant, R. (1994). *Fast algorithms for mining association rules*. Proceedings of the 20th International Conference on Very Large Data Bases (VLDB), 487-499.
2. Han, J., Pei, J., & Yin, Y. (2000). *Mining frequent patterns without candidate generation*. ACM SIGMOD Record, 29(2), 1-12.
3. Papachristou, G. (2023). *IT Job Posts Descriptions Dataset*. Kaggle Open Datasets (CC0: Public Domain).
4. Romero, C., & Ventura, S. (2020). *Educational data mining and learning analytics: An updated survey*. WIREs Data Mining and Knowledge Discovery, 10(3), e1355.
5. Radovilsky, Z., Hegde, V., & Zhang, H. (2018). *Comparing IT job demand and curriculum requirements: A data mining approach*. Journal of Information Systems Education, 29(4), 211-224.
6. React Core Team. (2025). *React 19 Documentation and Concurrent Architecture*. Meta Open Source.
7. SQLite Development Team. (2024). *SQLite Architecture and High-Concurrency Read Performance*. SQLite.org.
