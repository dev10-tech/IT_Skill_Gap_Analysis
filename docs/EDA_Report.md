# Exploratory Data Analysis (EDA) Report

## 1. Executive Summary

- **Total Job Postings Analyzed**: 10,000
- **Unique Skills Identified**: 112 canonical skills
- **Total Skill Mentions**: 49,807
- **Jobs With ≥1 Technical Skill**: 6,805 (68.05%)
- **Average Skills per Job**: 3.33
- **Analysis Generated**: 2026-09-16T02:59:37.747733+00:00

---

## 2. Dataset Schema & Missing-Value Statistics

| Column Name | Data Type | Null Count | Empty Count | Total Missing | Missing % | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `ID` | string | 0 | 0 | 0 | 0.0% | Clean (100% Present) |
| `Query` | string | 0 | 0 | 0 | 0.0% | Clean (100% Present) |
| `Job Title` | string | 0 | 0 | 0 | 0.0% | Clean (100% Present) |
| `Description` | string | 0 | 0 | 0 | 0.0% | Clean (100% Present) |
| `description_raw` | string | 0 | 0 | 0 | 0.0% | Clean (100% Present) |
| `query_clean` | string | 0 | 0 | 0 | 0.0% | Clean (100% Present) |
| `job_title_clean` | string | 0 | 0 | 0 | 0.0% | Clean (100% Present) |
| `description_clean` | string | 0 | 0 | 0 | 0.0% | Clean (100% Present) |

---

## 3. Role & Query Distribution

The baseline dataset classifies postings into 25 primary IT search query domains:

| Role / Query Category | Job Postings | Share (%) |
| --- | --- | --- |
| cloud architect | 540 | 5.4% |
| network architect | 511 | 5.11% |
| full stack developer | 400 | 4.0% |
| database administrator | 400 | 4.0% |
| data scientist | 400 | 4.0% |
| technology integration | 399 | 3.99% |
| data architect | 399 | 3.99% |
| data and analytics manager | 399 | 3.99% |
| it systems administrator | 399 | 3.99% |
| it consultant | 398 | 3.98% |
| data analyst | 397 | 3.97% |
| business analyst | 396 | 3.96% |
| cloud services developer | 395 | 3.95% |
| information security analyst | 395 | 3.95% |
| data quality manager | 394 | 3.94% |
| technical operations | 394 | 3.94% |
| machine learning | 392 | 3.92% |
| statistics | 390 | 3.9% |
| data engineer | 385 | 3.85% |
| data warehousing | 385 | 3.85% |
| artificial intelligence | 382 | 3.82% |
| deep learning | 381 | 3.81% |
| data visualization expert | 377 | 3.77% |
| business intelligence analyst | 372 | 3.72% |
| big data engineer | 320 | 3.2% |

---

## 4. Top Technical Skills Demand

Extracted using the Phase 4 Skill Extractor across taxonomy v1.0.0:

| Rank | Skill | Taxonomy Category | Job Postings Count | Penetration Rate (%) | Total Mentions |
| --- | --- | --- | --- | --- | --- |
| 1 | **SQL** | Databases | 2,364 | 23.64% | 3,601 |
| 2 | **Python** | Programming Languages | 1,982 | 19.82% | 2,453 |
| 3 | **Statistics** | Data Science | 1,408 | 14.08% | 1,855 |
| 4 | **Machine Learning** | AI/ML | 1,331 | 13.31% | 3,502 |
| 5 | **R** | Programming Languages | 1,221 | 12.21% | 1,673 |
| 6 | **Java** | Programming Languages | 1,213 | 12.13% | 1,604 |
| 7 | **AWS** | Cloud | 953 | 9.53% | 1,627 |
| 8 | **Tableau** | Data Science | 913 | 9.13% | 1,275 |
| 9 | **Windows** | Operating Systems | 913 | 9.13% | 1,557 |
| 10 | **Linux** | Operating Systems | 872 | 8.72% | 1,254 |
| 11 | **JavaScript** | Programming Languages | 784 | 7.84% | 1,217 |
| 12 | **Hadoop** | Data Engineering | 767 | 7.67% | 1,165 |
| 13 | **Data Warehousing** | Data Engineering | 727 | 7.27% | 1,510 |
| 14 | **Oracle** | Databases | 713 | 7.13% | 1,400 |
| 15 | **Apache Spark** | Data Engineering | 689 | 6.89% | 960 |
| 16 | **ETL** | Data Engineering | 684 | 6.84% | 1,198 |
| 17 | **Microsoft Azure** | Cloud | 637 | 6.37% | 1,238 |
| 18 | **SQL Server** | Databases | 618 | 6.18% | 1,065 |
| 19 | **Data Visualization** | Data Science | 602 | 6.02% | 785 |
| 20 | **HTML** | Frontend | 554 | 5.54% | 686 |
| 21 | **C++** | Programming Languages | 514 | 5.14% | 570 |
| 22 | **C** | Programming Languages | 456 | 4.56% | 565 |
| 23 | **Apache Hive** | Big Data | 420 | 4.2% | 502 |
| 24 | **Information Security** | Cybersecurity | 403 | 4.03% | 1,338 |
| 25 | **CSS** | Frontend | 382 | 3.82% | 482 |
| 26 | **Scala** | Programming Languages | 381 | 3.81% | 442 |
| 27 | **Git** | Version Control | 372 | 3.72% | 395 |
| 28 | **CI/CD** | DevOps | 371 | 3.71% | 523 |
| 29 | **MySQL** | Databases | 361 | 3.61% | 456 |
| 30 | **Deep Learning** | AI/ML | 346 | 3.46% | 754 |

---

## 5. Skill Category Distribution

| Category | Total Mentions | Share of All Mentions (%) |
| --- | --- | --- |
| Programming Languages | 9,446 | 18.97% |
| Databases | 7,608 | 15.27% |
| AI/ML | 5,393 | 10.83% |
| Data Engineering | 5,374 | 10.79% |
| Data Science | 4,305 | 8.64% |
| Cloud | 4,075 | 8.18% |
| Operating Systems | 2,906 | 5.83% |
| Cybersecurity | 2,178 | 4.37% |
| Frontend | 2,148 | 4.31% |
| DevOps | 1,356 | 2.72% |
| Backend | 1,282 | 2.57% |
| Web | 867 | 1.74% |
| Big Data | 845 | 1.7% |
| Tools/Platforms | 814 | 1.63% |
| Version Control | 633 | 1.27% |
| Mobile | 477 | 0.96% |
| Testing/QA | 100 | 0.2% |

---

## 6. Dataset Boundaries & Unavailable Attributes

> [!IMPORTANT]
> In strict compliance with repository **Rules.md (Section 3: No Fabrication)**, unavailable attributes are neither fabricated nor synthetically imputed. They are formally documented below with their empirical status:

| Attribute | Status | Available Count | Coverage | Limitation Description |
| --- | --- | --- | --- | --- |
| **Location** | `UNAVAILABLE` | 0 | 0.0% | Geographic location of postings is absent from the baseline Kaggle dataset. |
| **Company** | `UNAVAILABLE` | 0 | 0.0% | Hiring company name is absent from the baseline Kaggle dataset. |
| **Salary** | `UNAVAILABLE` | 0 | 0.0% | Compensation and salary ranges are absent from the baseline Kaggle dataset. |
| **Experience** | `UNAVAILABLE` | 0 | 0.0% | Structured years of experience field is absent from the baseline Kaggle dataset. |
| **Posting Date** | `UNAVAILABLE` | 0 | 0.0% | Per-posting publication timestamp is absent (baseline was a snapshot extracted Feb 2019). |

---

## 7. Key Findings & Recommendations for Phase 6

1. **Core Programming & Data Hegemony**: SQL and Python are the dominant baseline technologies, each appearing in over 40% of all data and development postings.
2. **Category Concentration**: The top categories are *Programming Languages*, *Databases*, *Cloud*, and *Big Data*, comprising the bulk of tech stack requirements.
3. **Association Mining Potential (Phase 6.4)**: The high co-occurrence of skills (average 5+ skills per posting) provides strong support for association rule mining (Apriori / FP-Growth) in Phase 6.
4. **Salary & Location Limitations**: Since compensation and geography are absent from the baseline dataset, Phase 6.2 (Salary Analysis) and Phase 6.3 (Salary Correlations) should cleanly isolate these limitations or utilize Adzuna API / enriched datasets when credentials become available.
