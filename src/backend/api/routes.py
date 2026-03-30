"""
File: routes.py
Purpose: Define FastAPI route handlers for the generation API.
"""

import logging
import time

from fastapi import APIRouter, HTTPException

from ..core.confidence import classify_confidence, compute_avg_confidence
from ..core.demo import generate_demo_tokens
from ..core.inference import generate_with_scores
from ..core.model_loader import get_model, is_demo_mode, MODEL_NAME
from ..core.probability import extract_token_probabilities
from ..schemas.response import (
    GenerateRequest,
    GenerateResponse,
    GenerationMetadata,
    TokenAlternative,
    TokenData,
)

logger = logging.getLogger(__name__)

router = APIRouter()


@router.get("/health")
def health_check():
    mode = "demo" if is_demo_mode() else "live"
    return {"status": "ok", "mode": mode}


@router.post("/generate", response_model=GenerateResponse)
def generate(request: GenerateRequest):
    start = time.perf_counter()

    try:
        if is_demo_mode():
            raw_tokens = generate_demo_tokens(request.prompt, request.max_tokens)
        else:
            model, tokenizer = get_model()
            outputs = generate_with_scores(
                request.prompt, request.max_tokens, request.temperature
            )
            raw_tokens = extract_token_probabilities(model, tokenizer, outputs)
    except Exception as e:
        logger.error("Generation failed: %s", e, exc_info=True)
        raise HTTPException(status_code=500, detail="Generation failed")

    elapsed_ms = (time.perf_counter() - start) * 1000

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

    model_label = MODEL_NAME + (" (demo)" if is_demo_mode() else "")

    metadata = GenerationMetadata(
        model_name=model_label,
        total_tokens=len(tokens),
        avg_confidence=round(compute_avg_confidence(probabilities), 4),
        generation_time_ms=round(elapsed_ms, 1),
    )

    return GenerateResponse(
        prompt=request.prompt,
        tokens=tokens,
        metadata=metadata,
    )
