"""
File: model_loader.py
Purpose: Load and cache the HuggingFace model and tokenizer as singletons.
"""

import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

_model = None
_tokenizer = None

MODEL_NAME = "openai-community/gpt2"


def get_device() -> str:
    if torch.cuda.is_available():
        return "cuda"
    return "cpu"


def load_model():
    """Load model and tokenizer, caching them for reuse."""
    global _model, _tokenizer

    if _model is not None and _tokenizer is not None:
        return _model, _tokenizer

    device = get_device()

    _tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
    _tokenizer.pad_token = _tokenizer.eos_token

    _model = AutoModelForCausalLM.from_pretrained(MODEL_NAME)
    _model.eval()
    _model.to(device)

    return _model, _tokenizer


def get_model():
    """Return the cached model and tokenizer, loading if needed."""
    return load_model()
