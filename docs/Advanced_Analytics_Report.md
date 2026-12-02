# Advanced Analytics Research Report (Phase 6)

> **Methodology:** Applied market basket analysis (FP-Growth), frequency aggregation, and conditional econometric modeling to 10,000 IT job postings.

## 1. Executive Summary

- **Corpus Size**: 10,000 job postings
- **Active Unique Skills Extracted**: 112 skills
- **Total Skill Mentions**: 49,807
- **Frequent Itemsets Discovered**: 1,480 itemsets (min support = 0.01)
- **Association Rules Generated**: 7,712 directional rules (min confidence = 0.2, min lift = 1.2)
- **Timestamp**: 2026-09-16T03:13:55.820688+00:00

---

## 2. Top Technical Skills Demand (Section 6.1)

| Rank | Skill | Category | Postings Count | Share (%) | Total Mentions | Avg Mentions/Posting |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| 1 | **SQL** | Databases | 2,364 | 23.64% | 3,601 | 1.52 |
| 2 | **Python** | Programming Languages | 1,982 | 19.82% | 2,453 | 1.24 |
| 3 | **Statistics** | Data Science | 1,408 | 14.08% | 1,855 | 1.32 |
| 4 | **Machine Learning** | AI/ML | 1,331 | 13.31% | 3,502 | 2.63 |
| 5 | **R** | Programming Languages | 1,221 | 12.21% | 1,673 | 1.37 |
| 6 | **Java** | Programming Languages | 1,213 | 12.13% | 1,604 | 1.32 |
| 7 | **AWS** | Cloud | 953 | 9.53% | 1,627 | 1.71 |
| 8 | **Tableau** | Data Science | 913 | 9.13% | 1,275 | 1.4 |
| 9 | **Windows** | Operating Systems | 913 | 9.13% | 1,557 | 1.71 |
| 10 | **Linux** | Operating Systems | 872 | 8.72% | 1,254 | 1.44 |
| 11 | **JavaScript** | Programming Languages | 784 | 7.84% | 1,217 | 1.55 |
| 12 | **Hadoop** | Data Engineering | 767 | 7.67% | 1,165 | 1.52 |
| 13 | **Data Warehousing** | Data Engineering | 727 | 7.27% | 1,510 | 2.08 |
| 14 | **Oracle** | Databases | 713 | 7.13% | 1,400 | 1.96 |
| 15 | **Apache Spark** | Data Engineering | 689 | 6.89% | 960 | 1.39 |
| 16 | **ETL** | Data Engineering | 684 | 6.84% | 1,198 | 1.75 |
| 17 | **Microsoft Azure** | Cloud | 637 | 6.37% | 1,238 | 1.94 |
| 18 | **SQL Server** | Databases | 618 | 6.18% | 1,065 | 1.72 |
| 19 | **Data Visualization** | Data Science | 602 | 6.02% | 785 | 1.3 |
| 20 | **HTML** | Frontend | 554 | 5.54% | 686 | 1.24 |
| 21 | **C++** | Programming Languages | 514 | 5.14% | 570 | 1.11 |
| 22 | **C** | Programming Languages | 456 | 4.56% | 565 | 1.24 |
| 23 | **Apache Hive** | Big Data | 420 | 4.2% | 502 | 1.2 |
| 24 | **Information Security** | Cybersecurity | 403 | 4.03% | 1,338 | 3.32 |
| 25 | **CSS** | Frontend | 382 | 3.82% | 482 | 1.26 |

---

## 3. Skill Category Hierarchy & Volume (Section 6.1)

| Rank | Category | Total Mentions | Share (%) | Postings Penetration (%) | Active Skills | Top Skills |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| 1 | **Programming Languages** | 9,446 | 18.97% | 33.2% | 14 | Python, R, Java, JavaScript |
| 2 | **Databases** | 7,608 | 15.27% | 30.96% | 10 | SQL, Oracle, SQL Server, MySQL |
| 3 | **AI/ML** | 5,393 | 10.83% | 14.34% | 8 | Machine Learning, Deep Learning, Natural Language Processing, TensorFlow |
| 4 | **Data Engineering** | 5,374 | 10.79% | 17.86% | 8 | Hadoop, Data Warehousing, Apache Spark, ETL |
| 5 | **Data Science** | 4,305 | 8.64% | 22.62% | 5 | Statistics, Tableau, Data Visualization, Power BI |
| 6 | **Cloud** | 4,075 | 8.18% | 13.72% | 6 | AWS, Microsoft Azure, Google Cloud, Amazon S3 |
| 7 | **Operating Systems** | 2,906 | 5.83% | 14.31% | 3 | Windows, Linux, macOS |
| 8 | **Cybersecurity** | 2,178 | 4.37% | 6.5% | 6 | Information Security, Cybersecurity, SIEM, Penetration Testing |
| 9 | **Frontend** | 2,148 | 4.31% | 8.21% | 8 | HTML, CSS, React, Angular |
| 10 | **DevOps** | 1,356 | 2.72% | 6.4% | 6 | CI/CD, Docker, Jenkins, Kubernetes |
| 11 | **Backend** | 1,282 | 2.57% | 7.3% | 10 | Node.js, .NET, Spring, ASP.NET |
| 12 | **Web** | 867 | 1.74% | 5.4% | 5 | Web Services, XML, JSON, REST API |
| 13 | **Big Data** | 845 | 1.7% | 5.15% | 4 | Apache Hive, MapReduce, HBase, Databricks |
| 14 | **Tools/Platforms** | 814 | 1.63% | 6.06% | 5 | Linux Shell, PowerShell, Jira, Confluence |
| 15 | **Version Control** | 633 | 1.27% | 4.83% | 4 | Git, GitHub, Bitbucket, GitLab |
| 16 | **Mobile** | 477 | 0.96% | 2.54% | 4 | Android, iOS, React Native, Xamarin |
| 17 | **Testing/QA** | 100 | 0.2% | 0.77% | 6 | Selenium, JUnit, JMeter, Postman |

---

## 4. Association Rule Mining & Tech Stack Affinity (Section 6.4)

Association rules evaluate which technologies are required simultaneously. The metrics used:
- **Support**: Probability of the joint skill combination occurring across all postings: $P(A \cap B)$
- **Confidence**: Conditional probability of requiring skill B given skill A: $P(B|A) = \frac{P(A \cap B)}{P(A)}$
- **Lift**: Ratio of observed co-occurrence to expected co-occurrence under independence: $\frac{P(B|A)}{P(B)}$. Lift > 1.0 signifies strong complementary demand.

### Top Association Rules (Ranked by Lift & Confidence)

| Rank | Rule (Antecedent → Consequent) | Support (%) | Confidence (%) | Lift | Conviction |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 1 | `{iOS} → {Android}` | 1.43% | 62.18% | **24.179** | 2.58 |
| 2 | `{Android} → {iOS}` | 1.43% | 55.43% | **24.179** | 2.19 |
| 3 | `{Apache Spark, Hadoop, Java, SQL} → {Apache Hive, Scala}` | 1.04% | 46.1% | **19.983** | 1.81 |
| 4 | `{Apache Hive, Scala} → {Apache Spark, Hadoop, Java, SQL}` | 1.04% | 45.22% | **19.983** | 1.78 |
| 5 | `{Kubernetes} → {Docker}` | 1.45% | 70.21% | **19.662** | 3.24 |
| 6 | `{Docker} → {Kubernetes}` | 1.45% | 40.74% | **19.662** | 1.65 |
| 7 | `{Apache Hive, Scala} → {Apache Spark, Hadoop, Java, Python}` | 1.35% | 58.6% | **19.357** | 2.34 |
| 8 | `{Apache Spark, Hadoop, Java, Python} → {Apache Hive, Scala}` | 1.35% | 44.66% | **19.357** | 1.76 |
| 9 | `{Hadoop, SQL, Scala} → {Apache Hive, Apache Spark, Java}` | 1.04% | 49.65% | **18.363** | 1.93 |
| 10 | `{Apache Hive, Apache Spark, Java} → {Hadoop, SQL, Scala}` | 1.04% | 38.59% | **18.363** | 1.59 |
| 11 | `{Apache Hive, Apache Spark, Java, Python} → {Hadoop, Scala}` | 1.35% | 62.59% | **18.357** | 2.58 |
| 12 | `{Hadoop, Scala} → {Apache Hive, Apache Spark, Java, Python}` | 1.35% | 39.66% | **18.357** | 1.62 |
| 13 | `{CSS, JavaScript} → {Git, HTML}` | 1.56% | 31.83% | **18.051** | 1.44 |
| 14 | `{Git, HTML} → {CSS, JavaScript}` | 1.56% | 88.33% | **18.051** | 8.15 |
| 15 | `{Apache Hive, SQL, Scala} → {Apache Spark, Hadoop, Java}` | 1.04% | 70.3% | **17.984** | 3.23 |
| 16 | `{Apache Spark, Hadoop, Java} → {Apache Hive, SQL, Scala}` | 1.04% | 26.69% | **17.984** | 1.34 |
| 17 | `{Apache Hive, Scala} → {Apache Spark, Hadoop, Java}` | 1.62% | 70.06% | **17.924** | 3.21 |
| 18 | `{Apache Spark, Hadoop, Java} → {Apache Hive, Scala}` | 1.62% | 41.35% | **17.924** | 1.67 |
| 19 | `{Apache Spark, Hadoop, SQL, Scala} → {Apache Hive, Java}` | 1.04% | 55.04% | **17.584** | 2.15 |
| 20 | `{Apache Hive, Java} → {Apache Spark, Hadoop, SQL, Scala}` | 1.04% | 33.33% | **17.584** | 1.47 |
| 21 | `{Apache Hive, Apache Spark, Java} → {Hadoop, Scala}` | 1.62% | 59.78% | **17.535** | 2.40 |
| 22 | `{Hadoop, Scala} → {Apache Hive, Apache Spark, Java}` | 1.62% | 47.41% | **17.535** | 1.85 |
| 23 | `{JSON} → {XML}` | 1.34% | 52.91% | **17.477** | 2.06 |
| 24 | `{XML} → {JSON}` | 1.34% | 44.17% | **17.477** | 1.75 |
| 25 | `{Apache Spark, Hadoop, Java} → {Apache Hive, Python, Scala}` | 1.35% | 34.59% | **17.434** | 1.50 |

### Top Pairwise Skill Co-occurrences

| Pair | Joint Postings Count | Overall Support (%) |
| :--- | :---: | :---: |
| **Python + SQL** | 1,005 | 14.77% |
| **Python + R** | 849 | 12.48% |
| **Machine Learning + Python** | 819 | 12.04% |
| **Java + Python** | 754 | 11.08% |
| **R + SQL** | 691 | 10.15% |
| **SQL + Tableau** | 665 | 9.77% |
| **Python + Statistics** | 602 | 8.85% |
| **SQL + Statistics** | 599 | 8.8% |
| **R + Statistics** | 567 | 8.33% |
| **Machine Learning + R** | 525 | 7.71% |
| **Data Warehousing + SQL** | 517 | 7.6% |
| **Apache Spark + Python** | 504 | 7.41% |
| **ETL + SQL** | 502 | 7.38% |
| **Hadoop + Python** | 496 | 7.29% |
| **Java + SQL** | 489 | 7.19% |

---

## 5. Domain-Specific Skill Profiles across 25 Roles (Section 6.1)

Top technologies and their **Affinity Index** (ratio of role penetration to market average) for key IT profiles:

### Role: `Data Scientist` (400 postings)
| Rank | Skill | Role Penetration (%) | Affinity Index |
| :---: | :--- | :---: | :---: |
| 1 | **Python** | 69.0% | 3.48x |
| 2 | **R** | 62.0% | 5.08x |
| 3 | **Machine Learning** | 60.0% | 4.51x |
| 4 | **Statistics** | 60.0% | 4.26x |
| 5 | **SQL** | 49.5% | 2.09x |
| 6 | **Hadoop** | 28.5% | 3.72x |

### Role: `Cloud Architect` (540 postings)
| Rank | Skill | Role Penetration (%) | Affinity Index |
| :---: | :--- | :---: | :---: |
| 1 | **AWS** | 34.63% | 3.63x |
| 2 | **Microsoft Azure** | 33.52% | 5.26x |
| 3 | **Java** | 20.37% | 1.68x |
| 4 | **Python** | 18.33% | 0.92x |
| 5 | **CI/CD** | 17.96% | 4.84x |
| 6 | **Google Cloud** | 17.78% | 5.56x |

### Role: `Full Stack Developer` (400 postings)
| Rank | Skill | Role Penetration (%) | Affinity Index |
| :---: | :--- | :---: | :---: |
| 1 | **JavaScript** | 72.5% | 9.25x |
| 2 | **HTML** | 51.5% | 9.3x |
| 3 | **CSS** | 49.25% | 12.89x |
| 4 | **React** | 44.75% | 13.77x |
| 5 | **Java** | 36.5% | 3.01x |
| 6 | **Angular** | 29.5% | 15.21x |

### Role: `Database Administrator` (400 postings)
| Rank | Skill | Role Penetration (%) | Affinity Index |
| :---: | :--- | :---: | :---: |
| 1 | **SQL** | 40.5% | 1.71x |
| 2 | **SQL Server** | 29.25% | 4.73x |
| 3 | **Oracle** | 24.5% | 3.44x |
| 4 | **Linux** | 16.75% | 1.92x |
| 5 | **Windows** | 15.75% | 1.73x |
| 6 | **MySQL** | 11.75% | 3.25x |

### Role: `Deep Learning` (381 postings)
| Rank | Skill | Role Penetration (%) | Affinity Index |
| :---: | :--- | :---: | :---: |
| 1 | **Deep Learning** | 18.11% | 5.23x |
| 2 | **Machine Learning** | 13.39% | 1.01x |
| 3 | **Python** | 13.12% | 0.66x |
| 4 | **C++** | 10.76% | 2.09x |
| 5 | **TensorFlow** | 8.14% | 3.43x |
| 6 | **Computer Vision** | 7.35% | 4.38x |

### Role: `Information Security Analyst` (395 postings)
| Rank | Skill | Role Penetration (%) | Affinity Index |
| :---: | :--- | :---: | :---: |
| 1 | **Information Security** | 53.67% | 13.32x |
| 2 | **Windows** | 29.11% | 3.19x |
| 3 | **Cybersecurity** | 22.78% | 7.35x |
| 4 | **SIEM** | 16.46% | 17.51x |
| 5 | **Linux** | 15.44% | 1.77x |
| 6 | **SQL** | 9.87% | 0.42x |

---

## 6. Dataset Boundaries & Conditional Analysis (Sections 6.2, 6.3, 6.5)

> [!IMPORTANT]
> In accordance with **Rules.md (Section 3: No Fabrication)**, analyses dependent on unavailable source fields are isolated and documented with empirical integrity:

| Analytical Domain | Section | Status | Observations | Findings / Limitation Statement |
| :--- | :---: | :---: | :---: | :--- |
| **Salary Distribution** | 6.2 | `UNAVAILABLE` | 0 | Salary data is absent from baseline Kaggle dataset (JobsDataset.csv). |
| **Salary vs Experience / Skills** | 6.3 | `UNAVAILABLE` | 0 | Numerical fields (salary, structured experience) are absent in the baseline dataset. No correlations computable without fabricating numbers. |
| **Time-Series Trends** | 6.5 | `UNAVAILABLE` | 0 | Per-posting timestamps are absent from baseline Kaggle dataset (JobsDataset.csv was an offline snapshot extracted Feb 2019). |

---

## 7. Strategic Recommendations for Student Curriculum (Phase 7 & 8)

1. **Foundational Anchors**: SQL and Python serve as the indispensable bedrock across data engineering, analytics, and software roles.
2. **Complementary Bundles**: Students learning Java should pair it with Spring Boot; students learning Python should pair it with SQL and Machine Learning to match industry market-basket affinity.
3. **Cloud Readiness**: AWS and Azure demand has high lift when combined with containerization (Docker, Kubernetes), indicating that isolated cloud knowledge is less valued than DevOps-integrated proficiency.
