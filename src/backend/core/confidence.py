"""
File: confidence.py
Purpose: Classify token confidence levels based on probability thresholds.
"""

from typing import Literal

HIGH_THRESHOLD = 0.6
MEDIUM_THRESHOLD = 0.3


def classify_confidence(probability: float) -> Literal["high", "medium", "low"]:
    """Classify a token's confidence based on its probability."""
    if probability > HIGH_THRESHOLD:
        return "high"
    if probability >= MEDIUM_THRESHOLD:
        return "medium"
    return "low"


def compute_avg_confidence(probabilities: list[float]) -> float:
    """Compute the mean probability across a list of token probabilities."""
    if not probabilities:
        return 0.0
    return sum(probabilities) / len(probabilities)
