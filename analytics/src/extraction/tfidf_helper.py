"""TF-IDF keyword assistance helper for Phase 4 NLP Skill Extraction.

Identifies salient domain n-grams from job descriptions.
PER PRD §FR-04: TF-IDF output must NOT automatically be treated as a verified
technical skill and is strictly segregated under 'tfidf_candidate'.
"""

from __future__ import annotations

import math
import re
from collections import Counter
from dataclasses import dataclass
from typing import Sequence


STOPWORDS = {
    "a", "about", "above", "after", "again", "against", "all", "am", "an", "and",
    "any", "are", "aren't", "as", "at", "be", "because", "been", "before", "being",
    "below", "between", "both", "but", "by", "can", "can't", "cannot", "could",
    "did", "do", "does", "doing", "don't", "down", "during", "each", "few", "for",
    "from", "further", "had", "has", "have", "having", "he", "her", "here", "hers",
    "herself", "him", "himself", "his", "how", "i", "if", "in", "into", "is", "it",
    "its", "itself", "let's", "me", "more", "most", "must", "my", "myself", "no",
    "nor", "not", "of", "off", "on", "once", "only", "or", "other", "ought", "our",
    "ours", "ourselves", "out", "over", "own", "same", "she", "should", "so", "some",
    "such", "than", "that", "the", "their", "theirs", "them", "themselves", "then",
    "there", "these", "they", "this", "those", "through", "to", "too", "under", "until",
    "up", "very", "was", "we", "were", "what", "when", "where", "which", "while",
    "who", "whom", "why", "with", "would", "you", "your", "yours", "yourself",
    "yourselves", "experience", "required", "years", "candidate", "role", "work",
    "responsibilities", "skills", "ability", "strong", "team", "working", "job"
}


@dataclass(frozen=True)
class TfidfCandidate:
    """A salient term discovered via TF-IDF scoring."""

    term: str
    tfidf_score: float
    frequency: int
    is_verified_skill: bool = False
    method: str = "tfidf_candidate"


def tokenize_document(text: str) -> list[str]:
    """Tokenize text into lowercase alpha words, filtering basic stopwords."""
    words = re.findall(r"\b[a-zA-Z]{2,}\b", text.lower())
    return [w for w in words if w not in STOPWORDS]


class TfidfKeywordHelper:
    """Computes TF-IDF scores across a mini-corpus or single job text."""

    def __init__(self, corpus: Sequence[str] | None = None):
        self.doc_count = 0
        self.doc_freqs: Counter[str] = Counter()
        if corpus:
            self.fit(corpus)

    def fit(self, corpus: Sequence[str]) -> None:
        """Fit document frequencies on the corpus."""
        self.doc_count = len(corpus)
        self.doc_freqs = Counter()
        for doc in corpus:
            unique_terms = set(tokenize_document(doc))
            for term in unique_terms:
                self.doc_freqs[term] += 1

    def extract_top_terms(self, text: str, top_k: int = 10) -> list[TfidfCandidate]:
        """Extract top TF-IDF keywords for a specific text."""
        tokens = tokenize_document(text)
        if not tokens:
            return []

        total_tokens = len(tokens)
        term_counts = Counter(tokens)
        candidates: list[TfidfCandidate] = []

        total_docs = max(self.doc_count, 1)

        for term, count in term_counts.items():
            tf = count / total_tokens
            df = self.doc_freqs.get(term, 1)
            # Smooth IDF
            idf = math.log((1 + total_docs) / (1 + df)) + 1.0
            score = round(tf * idf, 4)
            candidates.append(
                TfidfCandidate(term=term, tfidf_score=score, frequency=count)
            )

        candidates.sort(key=lambda c: (-c.tfidf_score, -c.frequency, c.term))
        return candidates[:top_k]
