import copy

import pytest

from taxonomy.taxonomy import (
    TaxonomyValidationError,
    find_ambiguous_mappings,
    load_taxonomy,
    normalize_skill_term,
    validate_taxonomy,
)


@pytest.fixture(scope="module")
def taxonomy():
    return load_taxonomy()


def test_taxonomy_loads_with_a_version_and_skills(taxonomy):
    report = validate_taxonomy(taxonomy)
    assert report["taxonomy_version"] == "1.0.0"
    assert report["canonical_skill_count"] > 0


def test_canonical_and_normalized_names_are_unique(taxonomy):
    report = validate_taxonomy(taxonomy)
    assert report["ambiguous_mappings"] == {}


def test_duplicate_canonical_and_normalized_names_are_rejected(taxonomy):
    duplicate_canonical = copy.deepcopy(taxonomy)
    duplicate_canonical["skills"][1]["canonical_name"] = "Java"
    with pytest.raises(TaxonomyValidationError, match="Duplicate canonical name"):
        validate_taxonomy(duplicate_canonical)

    duplicate_normalized = copy.deepcopy(taxonomy)
    duplicate_normalized["skills"][1]["normalized_name"] = "java"
    with pytest.raises(TaxonomyValidationError, match="Duplicate normalized name"):
        validate_taxonomy(duplicate_normalized)


def test_alias_normalization(taxonomy):
    assert normalize_skill_term("JS", taxonomy) == "JavaScript"
    assert normalize_skill_term("ReactJS", taxonomy) == "React"
    assert normalize_skill_term("React.js", taxonomy) == "React"
    assert normalize_skill_term("Postgres", taxonomy) == "PostgreSQL"


def test_normalization_is_case_insensitive(taxonomy):
    assert normalize_skill_term("jAvAsCrIpT", taxonomy) == "JavaScript"
    assert normalize_skill_term("  REACT js  ", taxonomy) == "React"


def test_technically_distinct_skills_remain_distinct(taxonomy):
    assert normalize_skill_term("Java", taxonomy) == "Java"
    assert normalize_skill_term("JavaScript", taxonomy) == "JavaScript"
    assert normalize_skill_term("SQL", taxonomy) == "SQL"
    assert normalize_skill_term("MySQL", taxonomy) == "MySQL"
    assert normalize_skill_term("Spring", taxonomy) == "Spring"
    assert normalize_skill_term("Spring Boot", taxonomy) == "Spring Boot"


def test_unknown_skill_returns_none(taxonomy):
    assert normalize_skill_term("ImaginaryFramework", taxonomy) is None


def test_ambiguous_aliases_are_detected_for_manual_review(taxonomy):
    ambiguous = copy.deepcopy(taxonomy)
    ambiguous["skills"][0]["aliases"].append("Shared Alias")
    ambiguous["skills"][1]["aliases"].append("shared alias")

    assert find_ambiguous_mappings(ambiguous) == {"shared alias": ["Java", "Python"]}
    with pytest.raises(TaxonomyValidationError, match="Ambiguous term mappings"):
        validate_taxonomy(ambiguous)
