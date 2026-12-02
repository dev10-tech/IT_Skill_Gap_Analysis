# Rules — AI Coding and Project Development Rules

These rules are mandatory for any AI/code assistant working on this repository.

---

## 1. General Rule

The AI must build the project incrementally according to `Phases.md`.

Do not attempt to create the entire application in one step.

Before making a major architectural change, check:

- PRD.md
- Architecture.md
- Rules.md
- current phase in Phases.md
- Memory.md if it exists

---

## 2. Technology Rules

### Backend

Use:

- Java
- Spring Boot
- Spring Data JPA
- PostgreSQL

Do not replace Spring Boot with Node.js, Django or another backend unless explicitly requested.

### Analytics

Use:

- Python
- Pandas
- NumPy
- scikit-learn
- spaCy where useful
- mlxtend for association rules if required

Do not move the core NLP/data-analysis workload into Java just for convenience.

### Frontend

Use:

- React
- REST API communication with Spring Boot
- one primary charting library

Do not put database queries directly in React.

---

## 3. Data Rules

### Public Data

At project start, use publicly available data.

Preferred sources:

1. IT Job Posts Descriptions dataset
2. IT Skills from Jobs dataset for optional validation
3. Adzuna API as an optional live source

The application must work without a paid/private data source.

### Source Attribution

Every imported dataset must record:

- source name;
- source URL;
- license;
- retrieval date;
- dataset version if available.

### No Fabrication

Never invent:

- salary;
- company;
- location;
- posting date;
- experience;
- skills;
- survey responses.

If unavailable:

```text
NULL / Unknown
```

not a guessed value.

---

## 4. Scraping/API Rules

Do not scrape a website simply because it is publicly viewable.

Only use:

- official APIs;
- datasets whose license permits the intended use;
- websites/sources where automated collection is permitted.

Respect:

- Terms of Service;
- robots.txt where applicable;
- API rate limits;
- attribution requirements.

Never bypass authentication, anti-bot controls or access restrictions.

---

## 5. NLP Rules

### Skill extraction hierarchy

Use this order:

1. controlled skill taxonomy;
2. exact/phrase matching;
3. aliases;
4. regex where appropriate;
5. NLP similarity/TF-IDF for discovery;
6. advanced ML only when justified.

TF-IDF is a term-importance method, not automatically a skill classifier.

Every newly discovered skill should be reviewed before being added to the canonical taxonomy.

---

## 6. Skill Normalization

Examples:

```text
"JS"          → JavaScript
"Javascript"  → JavaScript
"ReactJS"     → React
"React.js"    → React
"Postgres"    → PostgreSQL
"Postgre SQL" → PostgreSQL
```

Do not merge technically different technologies merely because their names are similar.

Example:

```text
Java ≠ JavaScript
Spring ≠ Spring Boot
AWS ≠ Azure
SQL ≠ MySQL
```

---

## 7. Skill Taxonomy Rules

Every canonical skill should have:

```text
name
normalized_name
category
aliases
```

Example:

```text
name: Spring Boot
normalized_name: spring_boot
category: Backend
aliases: SpringBoot, Spring Boot Framework
```

The taxonomy must be versioned.

---

## 8. Statistical Rules

### Demand

Use:

```text
Demand % =
jobs containing skill / eligible jobs × 100
```

Always state the denominator.

### Skill Gap

Use:

```text
Skill Gap =
Industry Demand % - Student Skill %
```

Do not claim that a positive gap means a student will fail to get a job.

### Salary

Only calculate salary statistics from records containing valid salary information.

Always report:

- sample size;
- currency;
- unit/time period when known.

Do not convert currencies without a documented exchange-rate source.

---

## 9. Correlation Rules

Correlation does not prove causation.

Correct:

> "AWS skill presence is correlated with salary in this dataset."

Incorrect:

> "Learning AWS causes higher salary."

The dashboard and report must use scientifically appropriate language.

---

## 10. Association Rules

Association mining should report at minimum:

- support;
- confidence;
- lift.

Do not display a rule merely because it looks intuitive.

Example:

```text
Java + Spring Boot → SQL
```

must be supported by the actual dataset.

---

## 11. Trend Rules

Trend analysis requires valid dates.

If the source has no reliable date:

```text
Trend analysis = unavailable
```

Do not create artificial dates.

For comparing datasets collected in different periods, clearly identify the collection period.

---

## 12. Survey Rules

The survey must separate:

- student/job-seeker responses;
- recruiter/HR responses.

Do not assume that student opinions represent recruiters.

Do not expose individual respondent information in the public dashboard.

Use aggregated results.

---

## 13. Privacy Rules

Do not collect unnecessary:

- phone numbers;
- personal addresses;
- passwords;
- government IDs;
- private employment information.

If Google Forms contains email collection, do not import emails into the analytical tables unless explicitly required and approved for the research purpose.

---

## 14. Database Rules

Use:

- foreign keys;
- indexes on frequently filtered fields;
- unique constraints where appropriate;
- migrations/versioned schema changes.

Never manually alter production schema without recording the change.

---

## 15. API Rules

All REST APIs should:

- validate input;
- return appropriate HTTP status codes;
- use consistent JSON responses;
- handle errors centrally;
- avoid leaking stack traces;
- log technical details server-side.

---

## 16. Error Handling

Data errors:

```text
Record invalid → log reason → skip or quarantine record
```

API errors:

```text
Return safe user-facing message
Log detailed technical error
```

NLP errors:

```text
Do not crash the complete pipeline because one job description is malformed.
```

---

## 17. Testing Rules

Every major module should have tests.

Minimum:

- Python unit tests for cleaning and skill extraction;
- Java unit tests for services;
- API tests for important endpoints;
- frontend tests for critical UI behavior;
- integration test for data import.

Do not claim a feature is complete without testing it.

---

## 18. Git Rules

Git will be handled by user manually do not execute any git commands

````

Do not commit:

- `.env`
- API keys
- passwords
- generated secrets
- large temporary files

---

## 19. AI Coding Behavior

The AI must:

1. inspect existing code before editing;
2. reuse existing utilities;
3. avoid duplicate classes/functions;
4. explain important architectural changes;
5. implement one phase at a time;
6. run tests after meaningful changes;
7. never silently change the technology stack;
8. never remove working features without approval;
9. never fabricate test results;
10. update `Memory.md` after meaningful progress once that file exists.

---

## 20. Dependency Rules

Do not add a library merely because it is popular.

Before adding a dependency, determine:

- why it is needed;
- whether an existing dependency already solves the problem;
- whether the license is acceptable;
- whether it is actively maintained;
- whether it increases deployment complexity.

Keep the dependency set small.

---

## 21. Security Rules

- Never hard-code secrets.
- Use environment variables.
- Validate file uploads.
- Restrict file types for imports.
- Limit API request sizes.
- Sanitize user-controlled text where needed.
- Do not execute uploaded files.

---

## 22. Research Rules

The final report must distinguish:

```text
Raw observation
       ↓
Processed data
       ↓
Statistical result
       ↓
Interpretation
       ↓
Recommendation
````

The system must not overstate findings.

---

## 23. Definition of Done

A feature is done only when:

- implementation exists;
- tests exist where appropriate;
- error handling exists;
- documentation is updated;
- no secrets are committed;
- existing features still work;
- the feature matches the PRD and current phase.
