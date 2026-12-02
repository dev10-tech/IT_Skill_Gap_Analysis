"""Unit and integration tests for Phase 10 — REST API Server."""

import json
import socket
import threading
import urllib.request
import urllib.error
from http.server import HTTPServer
import pytest

from api.server import SkillGapApiHandler


@pytest.fixture(scope="module")
def api_server():
    # Find free port
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.bind(("", 0))
    port = sock.getsockname()[1]
    sock.close()

    server = HTTPServer(("127.0.0.1", port), SkillGapApiHandler)
    server_thread = threading.Thread(target=server.serve_forever, daemon=True)
    server_thread.start()

    base_url = f"http://127.0.0.1:{port}"
    yield base_url

    server.shutdown()
    server.server_close()


def http_get(url):
    req = urllib.request.Request(url)
    with urllib.request.urlopen(req) as resp:
        body = resp.read().decode("utf-8")
        return resp.status, json.loads(body)


def http_post(url, data):
    encoded = json.dumps(data).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=encoded,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req) as resp:
        body = resp.read().decode("utf-8")
        return resp.status, json.loads(body)


def test_api_health(api_server):
    status, data = http_get(f"{api_server}/api/health")
    assert status == 200
    assert data["status"] == "UP"
    assert data["database"] == "connected"


def test_api_jobs_summary(api_server):
    status, data = http_get(f"{api_server}/api/jobs/summary")
    assert status == 200
    assert "total_job_postings_corpus" in data
    assert data["total_job_postings_corpus"] == 10000
    assert "jobs_in_database" in data


def test_api_jobs_list_and_pagination(api_server):
    status, data = http_get(f"{api_server}/api/jobs?page=1&limit=5")
    assert status == 200
    assert data["page"] == 1
    assert data["limit"] == 5
    assert len(data["jobs"]) == 5
    assert "total" in data


def test_api_jobs_search(api_server):
    status, data = http_get(f"{api_server}/api/jobs?query=Data&limit=5")
    assert status == 200
    assert "jobs" in data


def test_api_job_detail_and_404(api_server):
    status, jobs_data = http_get(f"{api_server}/api/jobs?limit=1")
    if jobs_data["jobs"]:
        first_id = jobs_data["jobs"][0]["id"]
        status, job = http_get(f"{api_server}/api/jobs/{first_id}")
        assert status == 200
        assert job["id"] == first_id
        assert "title" in job

    # 404 test
    with pytest.raises(urllib.error.HTTPError) as exc_info:
        http_get(f"{api_server}/api/jobs/non_existent_id_99999")
    assert exc_info.value.code == 404


def test_api_skills_list(api_server):
    status, data = http_get(f"{api_server}/api/skills?limit=10")
    assert status == 200
    assert "skills" in data
    assert len(data["skills"]) == 10


def test_api_skills_category_filter(api_server):
    status, data = http_get(f"{api_server}/api/skills?category=Databases&limit=10")
    assert status == 200
    for s in data["skills"]:
        assert s["category"].lower() == "databases"


def test_api_skill_detail(api_server):
    status, data = http_get(f"{api_server}/api/skills/1")
    assert status == 200
    assert data["id"] == 1
    assert "name" in data


def test_api_skills_top(api_server):
    status, data = http_get(f"{api_server}/api/skills/top?limit=5")
    assert status == 200
    assert len(data["top_skills"]) == 5
    assert data["top_skills"][0]["skill_name"] == "SQL"


def test_api_roles_list(api_server):
    status, data = http_get(f"{api_server}/api/roles")
    assert status == 200
    assert "roles" in data
    assert len(data["roles"]) >= 4


def test_api_role_skills_and_detail(api_server):
    status, data = http_get(f"{api_server}/api/roles/1/skills")
    assert status == 200
    assert "name" in data
    assert "must_have_skills" in data

    status2, data2 = http_get(f"{api_server}/api/roles/fullstack-web")
    assert status2 == 200
    assert data2["name"] == "Full-Stack Web & Frontend Developer"


def test_api_analytics_role_gap(api_server):
    status, data = http_get(f"{api_server}/api/analytics/role-gap?role=data-ai")
    assert status == 200
    assert "role_name" in data
    assert "gaps" in data
    assert len(data["gaps"]) > 0


def test_api_analytics_overview(api_server):
    status, data = http_get(f"{api_server}/api/analytics/overview")
    assert status == 200
    assert "kpi" in data
    assert data["kpi"]["totalJobs"] == 10000


def test_api_analytics_skill_demand(api_server):
    status, data = http_get(f"{api_server}/api/analytics/skill-demand")
    assert status == 200
    assert "skills" in data
    assert "categories" in data


def test_api_analytics_skill_gap(api_server):
    status, data = http_get(f"{api_server}/api/analytics/skill-gap")
    assert status == 200
    assert "gapData" in data
    assert "surveyMeta" in data
    assert len(data["gapData"]) > 0


def test_api_analytics_skill_combinations(api_server):
    status, data = http_get(f"{api_server}/api/analytics/skill-combinations")
    assert status == 200
    assert "combos" in data
    assert "associationRules" in data


def test_api_analytics_evaluation(api_server):
    status, data = http_get(f"{api_server}/api/analytics/evaluation")
    assert status == 200
    assert "overall" in data
    assert "ambiguous_skills" in data


def test_api_analytics_sensitivity(api_server):
    status, data = http_get(f"{api_server}/api/analytics/sensitivity")
    assert status == 200
    assert "regimes_evaluated" in data
    assert "skill_stability" in data


def test_api_analytics_salary_and_trends(api_server):
    status, sal = http_get(f"{api_server}/api/analytics/salary")
    assert status == 200
    assert sal["available"] is False

    status, tr = http_get(f"{api_server}/api/analytics/trends")
    assert status == 200
    assert tr["available"] is False


def test_api_analytics_location_and_experience(api_server):
    status, loc = http_get(f"{api_server}/api/analytics/location")
    assert status == 200
    assert loc["available"] is True
    assert "locationPreferences" in loc

    status, exp = http_get(f"{api_server}/api/analytics/experience")
    assert status == 200
    assert exp["available"] is True
    assert "statusDistribution" in exp


def test_api_recommendations(api_server):
    status, data = http_get(f"{api_server}/api/recommendations")
    assert status == 200
    assert "recommendations" in data
    assert len(data["recommendations"]) > 0


def test_api_survey_summary(api_server):
    status, data = http_get(f"{api_server}/api/survey/summary")
    assert status == 200
    assert "total_respondents" in data
    assert data["total_respondents"] >= 200


def test_api_survey_import_post(api_server):
    new_resp = {
        "submission_timestamp": "16/10/2026 12:00:00",
        "current_status": "Student (MCA/BCA/B.Tech)",
        "highest_qualification": "Postgraduate (MCA/M.Tech/M.Sc)",
        "preferred_domains": "Full-Stack Development, Cloud / DevOps",
        "primary_job_platform": "LinkedIn",
        "job_post_priority": "Skill & Tech Stack Match",
        "curriculum_match": "Somewhat aligned",
        "hiring_hurdle": "Lack of practical project exposure",
        "work_mode": "Hybrid",
        "preferred_location": "Bangalore",
        "ai_impact": "Will create more specialized roles",
    }
    status, res = http_post(f"{api_server}/api/survey/import", new_resp)
    assert status == 201
    assert res["status"] == "success"
    assert "respondent_id" in res


def test_api_curriculum(api_server):
    status, data = http_get(f"{api_server}/api/curriculum")
    assert status == 200
    assert "institution" in data
    assert "semesters" in data
    assert len(data["semesters"]) >= 4


def test_api_404_not_found(api_server):
    with pytest.raises(urllib.error.HTTPError) as exc_info:
        http_get(f"{api_server}/api/unknown-endpoint-xyz")
    assert exc_info.value.code == 404
