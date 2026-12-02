# Design — IT Skill Demand and Skill Gap Analysis Platform

## 1. Design Objective

The UI should feel like a professional analytics/research platform rather than a generic job portal.

The design should prioritize:

- readability;
- data interpretation;
- clear charts;
- research transparency;
- responsive layout;
- consistent visual hierarchy.

---

## 2. Visual Direction

Recommended style:

**Modern Data Analytics Dashboard**

Use a clean light-first interface with an optional dark mode later.

Avoid:

- excessive gradients;
- excessive animations;
- crowded charts;
- unnecessary glassmorphism;
- decorative UI that competes with data.

---

## 3. Suggested Color System

Use a restrained palette.

### Primary

```text
Primary: #2563EB
```

### Secondary

```text
Secondary: #0F766E
```

### Positive

```text
Success: #16A34A
```

### Warning

```text
Warning: #D97706
```

### Negative / High Gap

```text
Danger: #DC2626
```

### Neutral

```text
Background: #F8FAFC
Surface: #FFFFFF
Text: #0F172A
Muted Text: #64748B
Border: #E2E8F0
```

Do not use all colors simultaneously. Use semantic colors only where they communicate meaning.

---

## 4. Typography

Recommended:

```text
Font family:
Inter, system-ui, sans-serif
```

### Scale

```text
Page title: 28–32px
Section heading: 20–24px
Card heading: 16–18px
Body: 14–16px
Chart labels: 12–14px
Small metadata: 12px
```

Use font weight to create hierarchy instead of excessive font sizes.

---

## 5. Application Layout

```text
+----------------------------------------------------------+
| Logo / Project Name              Search / Profile        |
+----------------+-----------------------------------------+
|                |                                         |
| Dashboard      |                                         |
| Skill Demand   |             Main Content                |
| Skill Gap      |                                         |
| Salary         |                                         |
| Location       |                                         |
| Trends         |                                         |
| Recommendations                                         |
| Methodology   |                                         |
|                |                                         |
+----------------+-----------------------------------------+
```

Desktop:

- left sidebar;
- top header;
- main content.

Mobile:

- collapsible navigation;
- stacked cards;
- responsive charts.

---

## 6. Dashboard Home

### Header

```text
IT Skill Market Intelligence
Analyze industry demand, student skills and skill gaps.
```

### KPI cards

```text
Total Jobs
Unique Skills
Companies
Locations
Survey Respondents
```

Do not show fake values. Before data is loaded, show:

```text
—
```

or a loading state.

### Main charts

1. Top 10 Skills
2. Skill Category Distribution
3. Jobs by Location
4. Experience Distribution

---

## 7. Skill Demand Page

### Controls

```text
Role
Location
Experience
Skill Category
Date Range
Data Source
```

### Charts

Primary:

- horizontal bar chart for top skills.

Secondary:

- category distribution;
- skill demand by role;
- skill demand by location.

### Table

```text
Rank | Skill | Category | Jobs | Demand %
```

---

## 8. Skill Gap Page

This is the most important research page.

### Header

```text
Industry vs Student Skill Gap
```

### Main visualization

Grouped horizontal bar chart:

```text
Skill       Industry     Students
AWS         ██████████   ███
Python      █████████    █████
Docker      ███████      ██
Java        ███████████  ████████
```

### Table

```text
Skill | Industry Demand | Student Skill | Gap | Priority
```

Positive gap should be visually distinct from negative/zero gap.

Always show the sample sizes and a methodology note.

---

## 9. Salary Page

Only display salary charts when sufficient valid salary data exists.

Charts:

- salary distribution;
- median salary by experience;
- salary by location;
- salary by selected skill.

The UI must show:

```text
Based on N valid salary records
```

when appropriate.

---

## 10. Location Page

Show:

- jobs by location;
- top skills per location;
- salary by location when available.

Do not imply that the number of jobs is a complete representation of the entire labor market.

---

## 11. Skill Combination Page

Show frequent combinations.

Example:

```text
Java + Spring Boot + SQL
Python + Pandas + SQL
AWS + Docker + Kubernetes
```

For association rules show:

```text
Rule
Support
Confidence
Lift
```

---

## 12. Trend Page

Show trends only when reliable dates exist.

Example:

```text
Skill Demand Over Time
```

Use line charts.

Allow selecting a maximum of a reasonable number of skills at once to avoid unreadable charts.

If trend data is unavailable, display:

```text
Trend analysis is unavailable because the selected dataset
does not contain reliable posting dates.
```

---

## 13. Recommendation Page

### Title

```text
Recommended Skill Priorities
```

Each recommendation card:

```text
AWS

Priority: High

Industry Demand: 40%
Student Skill Availability: 15%
Observed Gap: 25%

Why this is recommended:
High industry demand combined with comparatively low
student skill availability in the analyzed sample.
```

Do not say:

```text
Learn AWS and you will get a job.
```

Use evidence-based wording.

---

## 14. Methodology Page

This page is mandatory for research transparency.

Display:

### Data Sources

- dataset name;
- source;
- license;
- retrieval date;
- number of records.

### Processing

```text
Raw Data
→ Cleaning
→ Skill Extraction
→ Normalization
→ Analysis
```

### Skill Gap Formula

```text
Gap = Industry Demand % - Student Skill %
```

### Limitations

Explain:

- dataset coverage;
- missing fields;
- survey sample size;
- geographic limitations;
- source bias;
- skill extraction limitations.

---

## 15. Filters

Filters should be consistent across analytics pages.

Possible filters:

```text
Job Role
Location
Experience
Skill Category
Skill
Date Range
Source
```

Use clear buttons:

```text
Apply Filters
Reset
```

Do not make every chart independently filterable unless required.

---

## 16. Loading States

Use skeletons/spinners for:

- KPI cards;
- charts;
- tables.

Never show empty charts while data is loading.

---

## 17. Empty States

Example:

```text
No salary data available

The selected dataset does not contain enough valid salary
records for this analysis.
```

---

## 18. Error States

Example:

```text
Unable to load skill demand

Please retry. If the problem continues, check the backend
service and data pipeline.
```

Do not expose Java stack traces to users.

---

## 19. Responsive Design

### Desktop

- sidebar;
- multi-column KPI cards;
- charts in two-column layouts where appropriate.

### Tablet

- smaller sidebar;
- two-column cards.

### Mobile

- collapsible navigation;
- one-column cards;
- horizontally scrollable tables;
- charts sized to viewport.

---

## 20. Accessibility

The frontend should:

- use semantic HTML;
- provide labels for controls;
- support keyboard navigation;
- maintain readable contrast;
- provide chart descriptions where practical;
- not rely only on color to communicate high/low gap.

---

## 21. Chart Rules

Choose the chart based on the question.

### Ranking

Horizontal bar chart.

### Distribution

Bar chart / histogram.

### Trend

Line chart.

### Composition

Bar chart or carefully used donut chart.

### Correlation

Scatter plot.

### Skill combinations

Table / network visualization only if necessary.

Avoid 3D charts.

Avoid pie charts for large category counts.

---

## 22. Dashboard Research Language

Prefer:

- "observed demand"
- "share of analyzed job postings"
- "observed skill gap"
- "association"
- "correlation"
- "based on the available sample"

Avoid:

- "guaranteed salary"
- "guaranteed job"
- "best technology"
- "industry will definitely need"
- "learning this skill guarantees employment"

---

## 23. Component Structure

Suggested React components:

```text
components/
├── layout/
│   ├── Sidebar
│   ├── Header
│   └── PageContainer
│
├── common/
│   ├── KpiCard
│   ├── LoadingState
│   ├── EmptyState
│   ├── ErrorState
│   └── FilterBar
│
├── charts/
│   ├── SkillDemandChart
│   ├── SkillGapChart
│   ├── SalaryChart
│   ├── LocationChart
│   └── TrendChart
│
└── tables/
    ├── SkillTable
    ├── GapTable
    └── AssociationRuleTable
```

---

## 24. Design Completion Criteria

The design is complete when:

- all pages have consistent navigation;
- all analytics have clear labels;
- real data replaces placeholders;
- loading/error/empty states exist;
- charts are readable;
- methodology is visible;
- mobile layout is usable;
- no visual element makes unsupported research claims.
