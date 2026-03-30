"""
File: response.py
Purpose: Pydantic models defining the API request and response schemas.
"""

from typing import Literal

from pydantic import BaseModel, Field


class GenerateRequest(BaseModel):
    prompt: str = Field(..., min_length=1, max_length=1000)
    max_tokens: int = Field(default=50, ge=1, le=200)
    temperature: float = Field(default=1.0, ge=0.1, le=2.0)


class TokenAlternative(BaseModel):
    text: str
    probability: float


class TokenData(BaseModel):
    text: str
    token_id: int
    probability: float
    log_probability: float
    confidence: Literal["high", "medium", "low"]
    top_alternatives: list[TokenAlternative]


class GenerationMetadata(BaseModel):
    model_name: str
    total_tokens: int
    avg_confidence: float
    generation_time_ms: float


class GenerateResponse(BaseModel):
    prompt: str
    tokens: list[TokenData]
    metadata: GenerationMetadata
