"""NLP Skill Extractor for job descriptions based on Phase 3 Skill Taxonomy.

Provides rule-based phrase matching, alias resolution, boundary-aware regexes,
confidence scoring, and category mapping per PRD §FR-04.
"""

from __future__ import annotations

import re
import unicodedata
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any, Sequence

from taxonomy.taxonomy import DEFAULT_TAXONOMY_PATH, load_taxonomy


@dataclass(frozen=True)
class ExtractedSkill:
    """A skill occurrence extracted from job description text."""

    canonical_name: str
    category: str
    matched_text: str
    start_char: int
    end_char: int
    confidence: float
    method: str

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


# Short skills that require strict case-matching to prevent false positives with English words
CASE_SENSITIVE_SKILLS = {"Go", "R", "C"}


def _build_regex_pattern(term: str) -> re.Pattern[str]:
    """Build a regex pattern with custom boundaries supporting symbols like ++, #, .NET."""
    escaped = re.escape(term)

    # Word boundary handling:
    # Left boundary: if term starts with word char, require non-word char or start of string
    if re.match(r"^[A-Za-z0-9]", term):
        prefix = r"(?<![A-Za-z0-9_])"
    else:
        prefix = r"(?<!\S)"

    # Right boundary: if term ends with word char or symbol, forbid trailing alphanumeric/symbols
    if re.match(r".*[A-Za-z0-9]$", term):
        suffix = r"(?![A-Za-z0-9_])"
    elif term.endswith("+"):
        suffix = r"(?![A-Za-z0-9_+])"
    elif term.endswith("#"):
        suffix = r"(?![A-Za-z0-9_#])"
    else:
        suffix = r"(?!\S)"

    pattern_str = f"{prefix}{escaped}{suffix}"
    flags = 0 if term in CASE_SENSITIVE_SKILLS else re.IGNORECASE
    return re.compile(pattern_str, flags)


class SkillExtractor:
    """Extracts standardized skills from free-form job descriptions."""

    def __init__(self, taxonomy: dict[str, Any] | None = None, taxonomy_path: Path = DEFAULT_TAXONOMY_PATH):
        self.taxonomy = taxonomy if taxonomy is not None else load_taxonomy(taxonomy_path)
        self.version = self.taxonomy.get("taxonomy_version", "1.0.0")
        self._patterns: list[tuple[re.Pattern[str], str, str, str, float]] = []
        self._compile_patterns()

    def _compile_patterns(self) -> None:
        """Compile regexes for all canonical names and aliases, sorted by length descending."""
        raw_items: list[tuple[str, str, str, str, float]] = []

        for skill in self.taxonomy.get("skills", []):
            canonical = skill["canonical_name"]
            category = skill["category"]

            # Add canonical name
            raw_items.append((canonical, canonical, category, "exact_canonical", 1.0))

            # Add aliases
            for alias in skill.get("aliases", []):
                alias_clean = alias.strip()
                if alias_clean and alias_clean.casefold() != canonical.casefold():
                    raw_items.append((alias_clean, canonical, category, "alias_match", 0.95))

        # Sort longer phrases first so that e.g. "Spring Boot" matches before "Spring",
        # "React Native" before "React", "JavaScript" before "Java"
        raw_items.sort(key=lambda x: len(x[0]), reverse=True)

        self._patterns = [
            (_build_regex_pattern(term), canonical, category, method, conf)
            for term, canonical, category, method, conf in raw_items
        ]

    def extract(self, text: str | None) -> list[ExtractedSkill]:
        """Extract all skill matches from raw description text, avoiding overlapping spans."""
        if not text or not isinstance(text, str):
            return []

        # Normalize unicode NFKC
        normalized_text = unicodedata.normalize("NFKC", text)

        # Track occupied character intervals to prevent overlapping tokens
        # (e.g., 'Spring Boot' should not yield a second match for 'Spring' at the same location)
        occupied_spans: list[tuple[int, int]] = []
        extracted: list[ExtractedSkill] = []

        for pattern, canonical, category, method, conf in self._patterns:
            for match in pattern.finditer(normalized_text):
                start, end = match.span()

                # Check if this span overlaps with an already matched longer span
                if any(start < o_end and end > o_start for o_start, o_end in occupied_spans):
                    continue

                # Extra disambiguation for single letter "C"
                matched_str = match.group(0)
                if canonical == "C" and matched_str == "C":
                    # Check surrounding context: e.g. "C/C++", "C, Python", "C and Java", "C programming"
                    window_start = max(0, start - 15)
                    window_end = min(len(normalized_text), end + 15)
                    window = normalized_text[window_start:window_end]
                    if not re.search(r"(?:programming|language|developer|\bC[#\+/]|,\s*C\b|\bC\s*,\s*(?:C\+\+|Java|Python))", window, re.IGNORECASE):
                        continue

                occupied_spans.append((start, end))
                extracted.append(
                    ExtractedSkill(
                        canonical_name=canonical,
                        category=category,
                        matched_text=matched_str,
                        start_char=start,
                        end_char=end,
                        confidence=conf,
                        method=method,
                    )
                )

        # Sort matches by start position in document
        extracted.sort(key=lambda s: s.start_char)
        return extracted

    def extract_unique(self, text: str | None) -> list[dict[str, Any]]:
        """Extract unique canonical skills with frequency count and highest confidence."""
        matches = self.extract(text)
        skill_map: dict[str, dict[str, Any]] = {}

        for match in matches:
            c_name = match.canonical_name
            if c_name not in skill_map:
                skill_map[c_name] = {
                    "canonical_name": c_name,
                    "category": match.category,
                    "count": 1,
                    "confidence": match.confidence,
                    "methods": [match.method],
                    "matched_forms": [match.matched_text],
                }
            else:
                skill_map[c_name]["count"] += 1
                skill_map[c_name]["confidence"] = max(skill_map[c_name]["confidence"], match.confidence)
                if match.method not in skill_map[c_name]["methods"]:
                    skill_map[c_name]["methods"].append(match.method)
                if match.matched_text not in skill_map[c_name]["matched_forms"]:
                    skill_map[c_name]["matched_forms"].append(match.matched_text)

        return sorted(skill_map.values(), key=lambda s: (-s["count"], s["canonical_name"]))


_GLOBAL_EXTRACTOR: SkillExtractor | None = None


def extract_skills(text: str | None) -> list[ExtractedSkill]:
    """Convenience function using a cached global SkillExtractor."""
    global _GLOBAL_EXTRACTOR
    if _GLOBAL_EXTRACTOR is None:
        _GLOBAL_EXTRACTOR = SkillExtractor()
    return _GLOBAL_EXTRACTOR.extract(text)
