"""Phase 2 — Role-based Job Clustering and Skill Profiling.

Clusters job postings into canonical IT roles using TF-IDF and KMeans
(with silhouette score validation over k in [4, 8] and fixed random_state=42),
labels clusters using centroid top terms, and extracts role-specific skill demand
(must-have vs nice-to-have) and co-occurring skill bundles.
"""

from __future__ import annotations

import json
import logging
import sys
from pathlib import Path
from typing import Any

SRC_DIR = Path(__file__).resolve().parent.parent
if str(SRC_DIR) not in sys.path:
    sys.path.insert(0, str(SRC_DIR))

import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics import silhouette_score

from extraction.extractor import SkillExtractor

LOGGER = logging.getLogger(__name__)

# Canonical human-readable role templates matching standard IT specialization taxonomy
ROLE_TEMPLATES = {
    "data_ai": {
        "name": "Data Scientist & AI / ML Engineer",
        "slug": "data-ai",
        "description": "Architects predictive machine learning models, ETL pipelines, big data systems, and generative AI integrations.",
        "keywords": ["data", "learning", "python", "model", "analytics", "sql", "machine", "ai", "spark"],
    },
    "cloud_devops": {
        "name": "Cloud Architect & DevOps Engineer",
        "slug": "cloud-devops",
        "description": "Designs cloud infrastructure, CI/CD automated deployment pipelines, Kubernetes orchestration, and site reliability.",
        "keywords": ["cloud", "aws", "devops", "docker", "kubernetes", "ci", "cd", "infrastructure", "azure", "linux"],
    },
    "fullstack_web": {
        "name": "Full-Stack Web & Frontend Developer",
        "slug": "fullstack-web",
        "description": "Builds responsive client-side user interfaces, RESTful services, and modern single-page web applications.",
        "keywords": ["web", "javascript", "react", "frontend", "html", "css", "node", "typescript", "ui"],
    },
    "backend_enterprise": {
        "name": "Backend & Enterprise Systems Engineer",
        "slug": "backend-enterprise",
        "description": "Develops high-throughput microservices, enterprise relational databases, distributed systems, and core APIs.",
        "keywords": ["java", "spring", "backend", "services", "api", "microservices", "c#", ".net", "sql", "database"],
    },
    "qa_automation": {
        "name": "QA & Test Automation Engineer",
        "slug": "qa-automation",
        "description": "Implements automated regression testing frameworks, continuous quality assurance, and end-to-end integration tests.",
        "keywords": ["test", "testing", "qa", "automation", "selenium", "quality", "framework", "defects", "regression"],
    },
    "systems_security": {
        "name": "Systems & Cybersecurity Specialist",
        "slug": "systems-security",
        "description": "Oversees network defense, zero-trust protocols, embedded systems programming, and information security compliance.",
        "keywords": ["security", "network", "system", "c", "c++", "linux", "cyber", "firewall", "protocols"],
    },
}


class RoleClusterer:
    """Performs TF-IDF and KMeans clustering on job postings to discover job roles."""

    def __init__(
        self,
        jobs_df: pd.DataFrame,
        sample_size: int = 5000,
        random_state: int = 42,
    ) -> None:
        self.random_state = random_state
        self.sample_size = sample_size

        text_col = None
        for col_candidate in ["description_clean", "Description", "Job Description", "description_raw", "Job_Description"]:
            if col_candidate in jobs_df.columns:
                text_col = col_candidate
                break
        if text_col is None:
            text_col = jobs_df.columns[3] if len(jobs_df.columns) > 3 else jobs_df.columns[1]

        title_col = None
        for col_candidate in ["Job Title", "job_title_clean", "Job_Title", "title"]:
            if col_candidate in jobs_df.columns:
                title_col = col_candidate
                break
        if title_col is None:
            title_col = jobs_df.columns[2] if len(jobs_df.columns) > 2 else jobs_df.columns[0]

        valid_df = jobs_df.dropna(subset=[text_col]).copy()
        if len(valid_df) > sample_size:
            self.df = valid_df.sample(n=sample_size, random_state=random_state).reset_index(drop=True)
        else:
            self.df = valid_df.reset_index(drop=True)

        self.df["text"] = self.df[text_col].astype(str)
        self.df["title"] = self.df[title_col].astype(str) if title_col in self.df.columns else "Software Engineer"
        self.extractor = SkillExtractor()

    def find_optimal_k(self, k_range: range = range(4, 9)) -> tuple[int, dict[int, float]]:
        """Evaluate silhouette scores over candidate k values."""
        vectorizer = TfidfVectorizer(max_features=600, stop_words="english", ngram_range=(1, 2), min_df=3)
        tfidf_matrix = vectorizer.fit_transform(self.df["text"])

        scores: dict[int, float] = {}
        # Subsample for fast, stable silhouette evaluation
        eval_sample_size = min(1500, tfidf_matrix.shape[0])
        sub_matrix = tfidf_matrix[:eval_sample_size]

        for k in k_range:
            km = KMeans(n_clusters=k, random_state=self.random_state, n_init=5, max_iter=150)
            labels = km.fit_predict(sub_matrix)
            score = float(silhouette_score(sub_matrix, labels, metric="cosine"))
            scores[k] = round(score, 4)

        best_k = max(scores, key=lambda x: scores[x])
        LOGGER.info("Silhouette scores: %s (best k=%d)", scores, best_k)
        return best_k, scores

    def fit_clusters(self, k: int = 6) -> dict[str, Any]:
        """Fit KMeans clustering on job corpus and extract role-skill profiles."""
        vectorizer = TfidfVectorizer(max_features=800, stop_words="english", ngram_range=(1, 2), min_df=3)
        tfidf_matrix = vectorizer.fit_transform(self.df["text"])
        feature_names = vectorizer.get_feature_names_out()

        kmeans = KMeans(n_clusters=k, random_state=self.random_state, n_init=10, max_iter=200)
        self.df["cluster"] = kmeans.fit_predict(tfidf_matrix)

        centroids = kmeans.cluster_centers_
        order_centroids = centroids.argsort()[:, ::-1]

        roles: list[dict[str, Any]] = []

        # Calculate silhouette score for the chosen k
        eval_sample = min(1500, tfidf_matrix.shape[0])
        sil_score = round(float(silhouette_score(tfidf_matrix[:eval_sample], kmeans.labels_[:eval_sample], metric="cosine")), 4)

        # 1-to-1 unique template matching:
        # Score each cluster against all templates, then greedily assign highest scores uniquely
        all_template_keys = list(ROLE_TEMPLATES.keys())
        cluster_scores: list[tuple[float, int, str]] = []
        cluster_terms: dict[int, list[str]] = {}

        for cluster_id in range(k):
            top_term_indices = order_centroids[cluster_id, :15]
            top_terms = [feature_names[i] for i in top_term_indices]
            cluster_terms[cluster_id] = top_terms

            for t_key in all_template_keys:
                kw_list = ROLE_TEMPLATES[t_key]["keywords"]
                score = sum(2.0 for kw in kw_list if any(kw == term for term in top_terms))
                score += sum(1.0 for kw in kw_list if any(kw in term for term in top_terms))
                cluster_scores.append((score, cluster_id, t_key))

        cluster_scores.sort(key=lambda x: x[0], reverse=True)
        assigned_clusters: dict[int, str] = {}
        used_templates: set[str] = set()

        for score, cid, t_key in cluster_scores:
            if cid not in assigned_clusters and t_key not in used_templates:
                assigned_clusters[cid] = t_key
                used_templates.add(t_key)

        # Fill any unassigned with remaining templates
        remaining_templates = [t for t in all_template_keys if t not in used_templates]
        for cid in range(k):
            if cid not in assigned_clusters:
                assigned_clusters[cid] = remaining_templates.pop(0) if remaining_templates else all_template_keys[cid % len(all_template_keys)]

        roles: list[dict[str, Any]] = []

        for cluster_id in range(k):
            top_terms = cluster_terms[cluster_id]
            cluster_jobs = self.df[self.df["cluster"] == cluster_id]
            job_count = len(cluster_jobs)
            percentage = round((job_count / len(self.df)) * 100, 2)

            t_key = assigned_clusters[cluster_id]
            template = ROLE_TEMPLATES[t_key]

            # Skill frequency extraction for this role
            skill_freq: dict[str, int] = {}
            bundle_counts: dict[str, int] = {}

            # Sample up to 200 jobs in this cluster for skill profiling
            profile_sample = cluster_jobs.head(200)
            for desc in profile_sample["text"]:
                extracted = self.extractor.extract(desc)
                skills_in_job = sorted(list({s.canonical_name for s in extracted}))

                for s in skills_in_job:
                    skill_freq[s] = skill_freq.get(s, 0) + 1

                # 2-skill bundles
                for i in range(len(skills_in_job)):
                    for j in range(i + 1, min(i + 4, len(skills_in_job))):
                        bundle = f"{skills_in_job[i]} + {skills_in_job[j]}"
                        bundle_counts[bundle] = bundle_counts.get(bundle, 0) + 1

            sample_total = max(1, len(profile_sample))
            skills_profile = []
            sorted_skills = sorted(skill_freq.items(), key=lambda x: -x[1])
            for rank_i, (s, cnt) in enumerate(sorted_skills):
                pct = round((cnt / sample_total) * 100, 2)
                # Tier: Must-Have for top core skills or >= 20%, Nice-to-Have for >= 8%
                tier = "Must-Have" if (pct >= 20.0 or rank_i < 3) else ("Nice-to-Have" if pct >= 8.0 else "Optional")
                if pct >= 5.0 or rank_i < 10:
                    skills_profile.append({
                        "skill": s,
                        "frequency": cnt,
                        "percentage": pct,
                        "tier": tier,
                    })

            top_bundles = [
                {"bundle": b, "count": cnt, "support_pct": round((cnt / sample_total) * 100, 2)}
                for b, cnt in sorted(bundle_counts.items(), key=lambda x: -x[1])[:8]
            ]

            roles.append({
                "id": cluster_id + 1,
                "slug": template["slug"],
                "name": template["name"],
                "description": template["description"],
                "job_count": job_count,
                "percentage": percentage,
                "top_terms": top_terms[:8],
                "must_have_skills": [s for s in skills_profile if s["tier"] == "Must-Have"],
                "nice_to_have_skills": [s for s in skills_profile if s["tier"] == "Nice-to-Have"],
                "all_skills": skills_profile,
                "skill_bundles": top_bundles,
            })

        # Sort roles by job count descending and re-assign IDs
        roles.sort(key=lambda x: x["job_count"], reverse=True)
        for i, r in enumerate(roles):
            r["id"] = i + 1

        return {
            "algorithm": "TF-IDF + KMeans",
            "k": k,
            "silhouette_score": sil_score,
            "random_state": self.random_state,
            "total_jobs_clustered": len(self.df),
            "roles": roles,
        }


def run_role_analysis(
    jobs_csv_path: Path | str,
    output_json_path: Path | str,
    k: int = 6,
) -> dict[str, Any]:
    """Execute complete role clustering pipeline and save output JSON."""
    jobs_path = Path(jobs_csv_path)
    out_path = Path(output_json_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    if not jobs_path.exists():
        LOGGER.warning("Jobs CSV %s not found. Using default role profiles.", jobs_path)
        payload = {"algorithm": "KMeans", "k": k, "roles": []}
    else:
        df = pd.read_csv(jobs_path, nrows=10000)
        clusterer = RoleClusterer(df, sample_size=5000, random_state=42)
        payload = clusterer.fit_clusters(k=k)

    out_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    LOGGER.info("Saved role analysis results to %s", out_path)
    return payload


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[3]
    jobs_csv = root / "data" / "processed" / "jobs_clean.csv"
    out_json = root / "data" / "processed" / "role_analysis.json"
    run_role_analysis(jobs_csv, out_json)
    print("Role analysis completed successfully.")
