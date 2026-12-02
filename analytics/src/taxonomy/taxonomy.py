"""Load, validate, and normalize terms against the Phase 3 skill taxonomy."""

from __future__ import annotations

import json
import re
import unicodedata
from collections import defaultdict
from pathlib import Path
from typing import Any


DEFAULT_TAXONOMY_PATH = Path(__file__).with_name("skills_taxonomy.json")
REQUIRED_SKILL_FIELDS = ("canonical_name", "normalized_name", "category", "aliases")


class TaxonomyValidationError(ValueError):
    """Raised when taxonomy data has invalid or ambiguous mappings."""


def normalize_lookup_key(term: object) -> str:
    """Create the deterministic case-insensitive key used for exact lookup only."""
    if term is None:
        return ""
    return re.sub(r"\s+", " ", unicodedata.normalize("NFKC", str(term))).strip().casefold()


def find_ambiguous_mappings(taxonomy: dict[str, Any]) -> dict[str, list[str]]:
    """Return lookup keys that point to more than one canonical skill."""
    mappings: defaultdict[str, set[str]] = defaultdict(set)
    for skill in taxonomy.get("skills", []):
        canonical_name = skill.get("canonical_name", "")
        for value in (canonical_name, skill.get("normalized_name", ""), *skill.get("aliases", [])):
            key = normalize_lookup_key(value)
            if key:
                mappings[key].add(canonical_name)
    return {key: sorted(names) for key, names in mappings.items() if len(names) > 1}


def validate_taxonomy(taxonomy: dict[str, Any]) -> dict[str, Any]:
    """Validate schema, uniqueness, and non-ambiguous term mappings."""
    version = taxonomy.get("taxonomy_version")
    skills = taxonomy.get("skills")
    if not isinstance(version, str) or not version.strip():
        raise TaxonomyValidationError("Taxonomy must contain a non-empty taxonomy_version.")
    if not isinstance(skills, list) or not skills:
        raise TaxonomyValidationError("Taxonomy must contain a non-empty skills list.")

    canonical_keys: set[str] = set()
    normalized_names: set[str] = set()
    for index, skill in enumerate(skills):
        if not isinstance(skill, dict):
            raise TaxonomyValidationError(f"Skill at index {index} must be an object.")
        missing_fields = [field for field in REQUIRED_SKILL_FIELDS if field not in skill]
        if missing_fields:
            raise TaxonomyValidationError(f"Skill at index {index} is missing fields: {missing_fields}")
        if not isinstance(skill["aliases"], list) or not all(
            isinstance(alias, str) and normalize_lookup_key(alias) for alias in skill["aliases"]
        ):
            raise TaxonomyValidationError(f"Aliases for {skill['canonical_name']!r} must be non-empty strings.")
        canonical_key = normalize_lookup_key(skill["canonical_name"])
        normalized_key = normalize_lookup_key(skill["normalized_name"])
        category = skill["category"]
        if not canonical_key or not normalized_key or not isinstance(category, str) or not category.strip():
            raise TaxonomyValidationError(
                f"Skill at index {index} must have non-empty canonical_name, normalized_name, and category."
            )
        if canonical_key in canonical_keys:
            raise TaxonomyValidationError(f"Duplicate canonical name: {skill['canonical_name']!r}")
        if normalized_key in normalized_names:
            raise TaxonomyValidationError(f"Duplicate normalized name: {skill['normalized_name']!r}")
        canonical_keys.add(canonical_key)
        normalized_names.add(normalized_key)

    ambiguous_mappings = find_ambiguous_mappings(taxonomy)
    if ambiguous_mappings:
        raise TaxonomyValidationError(f"Ambiguous term mappings require manual review: {ambiguous_mappings}")
    return {
        "taxonomy_version": version,
        "canonical_skill_count": len(skills),
        "alias_count": sum(len(skill["aliases"]) for skill in skills),
        "categories": sorted({skill["category"] for skill in skills}),
        "ambiguous_mappings": ambiguous_mappings,
    }


def load_taxonomy(taxonomy_path: Path = DEFAULT_TAXONOMY_PATH) -> dict[str, Any]:
    """Load and validate a taxonomy JSON document before it can be used."""
    if not taxonomy_path.is_file():
        raise FileNotFoundError(f"Taxonomy file does not exist: {taxonomy_path}")
    try:
        taxonomy = json.loads(taxonomy_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as error:
        raise TaxonomyValidationError(f"Taxonomy JSON is invalid: {error}") from error
    validate_taxonomy(taxonomy)
    return taxonomy


def build_lookup(taxonomy: dict[str, Any]) -> dict[str, str]:
    """Build a validated exact-term lookup from names and aliases to canonical names."""
    validate_taxonomy(taxonomy)
    lookup: dict[str, str] = {}
    for skill in taxonomy["skills"]:
        for value in (skill["canonical_name"], skill["normalized_name"], *skill["aliases"]):
            lookup[normalize_lookup_key(value)] = skill["canonical_name"]
    return lookup


def normalize_skill_term(term: object, taxonomy: dict[str, Any] | None = None) -> str | None:
    """Return a canonical skill name for an exact known term, otherwise None."""
    selected_taxonomy = load_taxonomy() if taxonomy is None else taxonomy
    return build_lookup(selected_taxonomy).get(normalize_lookup_key(term))
