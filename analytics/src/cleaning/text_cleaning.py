"""Non-destructive text normalization for Phase 2."""

from __future__ import annotations

import html
import re
import unicodedata
from html.parser import HTMLParser

import pandas as pd


class _HtmlTextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.parts: list[str] = []

    def handle_data(self, data: str) -> None:
        self.parts.append(data)

    def get_text(self) -> str:
        return " ".join(self.parts)


_MOJIBAKE_REPLACEMENTS = {
    "â€™": "’",
    "â€˜": "‘",
    "â€œ": "“",
    "â€": "”",
    "â€“": "–",
    "â€”": "—",
    "Â ": " ",
}


def _as_text(value: object) -> str:
    """Return a source value as text without turning missing values into strings."""
    if pd.isna(value):
        return ""
    return str(value)


def normalize_whitespace(value: object) -> str:
    """Normalize Unicode and repeated whitespace without stripping punctuation."""
    text = unicodedata.normalize("NFKC", _as_text(value)).replace("\u00a0", " ")
    for broken, replacement in _MOJIBAKE_REPLACEMENTS.items():
        text = text.replace(broken, replacement)
    return re.sub(r"\s+", " ", text).strip()


def clean_description(value: object) -> str:
    """Remove HTML markup and normalize whitespace while preserving textual content."""
    text = html.unescape(_as_text(value))
    parser = _HtmlTextExtractor()
    parser.feed(text)
    parser.close()
    return normalize_whitespace(parser.get_text())


def clean_job_title(value: object) -> str:
    """Conservatively normalize a job title without categorising the role."""
    return normalize_whitespace(value)


def normalize_query(value: object) -> str:
    """Normalize query whitespace and case for consistent later comparison.

    Source `Query` remains untouched; the new field uses Unicode case folding only
    and does not map a query to a skill or role taxonomy.
    """
    return normalize_whitespace(value).casefold()
