"""
File: routes.py
Purpose: Define FastAPI route handlers for the generation API.
"""

import time

from fastapi import APIRouter

from ..core.confidence import classify_confidence, compute_avg_confidence
from ..core.inference import generate_with_scores
from ..core.model_loader import get_model, MODEL_NAME
from ..core.probability import extract_token_probabilities
from ..schemas.response import (
    GenerateRequest,
    GenerateResponse,
    GenerationMetadata,
    TokenAlternative,
    TokenData,
)

router = APIRouter()


@router.get("/health")
def health_check():
    return {"status": "ok"}


@router.post("/generate", response_model=GenerateResponse)
def generate(request: GenerateRequest):
    model, tokenizer = get_model()

    start = time.perf_counter()
    outputs = generate_with_scores(
        request.prompt, request.max_tokens, request.temperature
    )
    elapsed_ms = (time.perf_counter() - start) * 1000

    raw_tokens = extract_token_probabilities(model, tokenizer, outputs)

    tokens = []
    probabilities = []

    for t in raw_tokens:
        confidence = classify_confidence(t["probability"])
        probabilities.append(t["probability"])

        tokens.append(TokenData(
            text=t["text"],
            token_id=t["token_id"],
            probability=t["probability"],
            log_probability=t["log_probability"],
            confidence=confidence,
            top_alternatives=[
                TokenAlternative(**alt) for alt in t["top_alternatives"]
            ],
        ))

    metadata = GenerationMetadata(
        model_name=MODEL_NAME,
        total_tokens=len(tokens),
        avg_confidence=round(compute_avg_confidence(probabilities), 4),
        generation_time_ms=round(elapsed_ms, 1),
    )

    return GenerateResponse(
        prompt=request.prompt,
        tokens=tokens,
        metadata=metadata,
    )
