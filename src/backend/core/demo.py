"""
File: demo.py
Purpose: Provide realistic mock generation data when the model is unavailable.
         Activated automatically if the HuggingFace model cannot be downloaded.
"""

import math
import random

from .confidence import classify_confidence

# Pre-built sequences with hand-tuned probabilities to demonstrate
# high-confidence, medium-confidence, and low-confidence (hallucinated) regions.
DEMO_SEQUENCES = {
    "default": [
        (" Paris", 0.91),
        (",", 0.85),
        (" which", 0.42),
        (" is", 0.78),
        (" known", 0.55),
        (" for", 0.82),
        (" its", 0.76),
        (" iconic", 0.38),
        (" E", 0.62),
        ("iffel", 0.95),
        (" Tower", 0.93),
        (",", 0.72),
        (" world", 0.28),
        ("-class", 0.35),
        (" cuisine", 0.41),
        (",", 0.68),
        (" and", 0.81),
        (" the", 0.74),
        (" Lou", 0.63),
        ("vre", 0.92),
        (" Museum", 0.88),
        (".", 0.79),
        (" The", 0.45),
        (" city", 0.61),
        (" was", 0.34),
        (" founded", 0.22),
        (" in", 0.65),
        (" the", 0.71),
        (" 3rd", 0.18),
        (" century", 0.43),
        (" BC", 0.15),
        (" by", 0.52),
        (" a", 0.29),
        (" tribe", 0.12),
        (" called", 0.37),
        (" the", 0.68),
        (" Par", 0.44),
        ("isii", 0.09),
        (".", 0.73),
        (" It", 0.55),
        (" has", 0.62),
        (" a", 0.71),
        (" population", 0.48),
        (" of", 0.83),
        (" approximately", 0.26),
        (" 2", 0.19),
        (".", 0.65),
        ("1", 0.11),
        (" million", 0.72),
        (".", 0.68),
    ],
}

ALTERNATIVES_POOL = [
    (" the", 0.05), (" a", 0.03), (" an", 0.02),
    (" is", 0.04), (" was", 0.03), (" has", 0.02),
    (" of", 0.04), (" in", 0.03), (" and", 0.02),
    (" to", 0.03), (",", 0.02), (".", 0.01),
]


def generate_demo_tokens(prompt: str, max_tokens: int) -> list[dict]:
    """Generate mock token data with realistic probability distributions."""
    sequence = DEMO_SEQUENCES["default"]
    tokens_to_use = sequence[:max_tokens]

    result = []
    for i, (text, prob) in enumerate(tokens_to_use):
        log_prob = math.log(prob) if prob > 0 else -10.0

        # Pick random alternatives, scaled relative to main token probability
        alts = []
        sampled = random.sample(ALTERNATIVES_POOL, min(5, len(ALTERNATIVES_POOL)))
        remaining = 1.0 - prob
        for alt_text, alt_weight in sampled:
            alt_prob = round(remaining * alt_weight * random.uniform(0.5, 1.5), 4)
            alts.append({"text": alt_text, "probability": alt_prob})

        result.append({
            "token_id": 1000 + i,
            "text": text,
            "probability": round(prob, 4),
            "log_probability": round(log_prob, 4),
            "top_alternatives": alts,
        })

    return result
