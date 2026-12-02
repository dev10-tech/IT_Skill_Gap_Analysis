import pytest

from extraction.extractor import SkillExtractor, extract_skills
from extraction.tfidf_helper import TfidfKeywordHelper


@pytest.fixture(scope="module")
def extractor():
    return SkillExtractor()


def test_extractor_finds_canonical_skills(extractor):
    text = "We are hiring a Senior Software Engineer with strong skills in Python and SQL."
    skills = extractor.extract(text)
    canonical_names = [s.canonical_name for s in skills]

    assert "Python" in canonical_names
    assert "SQL" in canonical_names
    assert all(s.method == "exact_canonical" for s in skills)
    assert all(s.confidence == 1.0 for s in skills)


def test_extractor_resolves_aliases_to_canonical(extractor):
    text = "Seeking a developer experienced with JS, React.js, Postgres, and k8s deployments."
    skills = extractor.extract(text)
    canonical_map = {s.matched_text: s.canonical_name for s in skills}

    assert canonical_map.get("JS") == "JavaScript"
    assert canonical_map.get("React.js") == "React"
    assert canonical_map.get("Postgres") == "PostgreSQL"
    assert canonical_map.get("k8s") == "Kubernetes"

    # Verify alias metadata
    js_skill = next(s for s in skills if s.matched_text == "JS")
    assert js_skill.method == "alias_match"
    assert js_skill.confidence == 0.95


def test_symbol_boundaries_cpp_csharp_dotnet(extractor):
    text = "C++ backend systems running with C# services on .NET Core."
    skills = extractor.extract(text)
    canonical_names = {s.canonical_name for s in skills}

    assert "C++" in canonical_names
    assert "C#" in canonical_names
    assert ".NET" in canonical_names


def test_longer_phrases_match_before_substrings(extractor):
    # 'Spring Boot' must not produce a false split match for 'Spring' at the exact same location
    text = "Experience with Spring Boot and React Native is required."
    skills = extractor.extract(text)
    names = [s.canonical_name for s in skills]

    assert "Spring Boot" in names
    assert names.count("Spring") == 0  # Should NOT double-match Spring inside Spring Boot
    assert "React Native" in names
    assert names.count("React") == 0  # Should NOT double-match React inside React Native


def test_categories_correctly_assigned(extractor):
    text = "Proficiency in AWS, Docker, React, and MongoDB."
    skills = extractor.extract(text)
    categories = {s.canonical_name: s.category for s in skills}

    assert categories["AWS"] == "Cloud"
    assert categories["Docker"] == "DevOps"
    assert categories["React"] == "Frontend"
    assert categories["MongoDB"] == "Databases"


def test_case_sensitive_go_disambiguation(extractor):
    # 'go' as an English verb should not match Go language, but uppercase 'Go' should
    text_verb = "Candidates must go to the office and go through the interview process."
    skills_verb = extractor.extract(text_verb)
    assert not any(s.canonical_name == "Go" for s in skills_verb)

    text_skill = "Looking for a backend developer proficient in Go and Kubernetes."
    skills_lang = extractor.extract(text_skill)
    assert any(s.canonical_name == "Go" for s in skills_lang)


def test_extract_unique_aggregation(extractor):
    text = "Python developer needed. Strong Python 3 background and Python scripting."
    unique = extractor.extract_unique(text)
    assert len(unique) == 1
    assert unique[0]["canonical_name"] == "Python"
    assert unique[0]["count"] == 3


def test_empty_and_invalid_inputs(extractor):
    assert extractor.extract("") == []
    assert extractor.extract(None) == []
    assert extractor.extract_unique("") == []


def test_tfidf_helper_discovers_keywords_segregated_from_taxonomy():
    corpus = [
        "Develop high performance microservices with distributed caching and event streaming.",
        "Maintain cloud microservices architecture with automated CI/CD pipelines.",
        "Full stack engineer building microservices with responsive user interfaces."
    ]
    helper = TfidfKeywordHelper(corpus)
    top_terms = helper.extract_top_terms(corpus[0], top_k=5)

    assert len(top_terms) > 0
    # Confirm method is strictly marked as candidate per PRD FR-04
    assert all(term.method == "tfidf_candidate" for term in top_terms)
    assert all(not term.is_verified_skill for term in top_terms)
