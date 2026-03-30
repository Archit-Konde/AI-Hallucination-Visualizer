"""
File: model_loader.py
Purpose: Load and cache the HuggingFace model and tokenizer as singletons.
         Falls back to demo mode if the model cannot be downloaded.
"""

import logging
import threading

_model = None
_tokenizer = None
_demo_mode = False
_lock = threading.Lock()

MODEL_NAME = "openai-community/gpt2"

logger = logging.getLogger(__name__)


def get_device() -> str:
    import torch
    if torch.cuda.is_available():
        return "cuda"
    return "cpu"


def is_demo_mode() -> bool:
    return _demo_mode


def load_model():
    """Load model and tokenizer, caching them for reuse.
    Falls back to demo mode if loading fails."""
    global _model, _tokenizer, _demo_mode

    if _demo_mode:
        return None, None

    if _model is not None and _tokenizer is not None:
        return _model, _tokenizer

    with _lock:
        # Double-check after acquiring lock
        if _model is not None and _tokenizer is not None:
            return _model, _tokenizer

        try:
            import torch
            from transformers import AutoModelForCausalLM, AutoTokenizer

            device = get_device()

            _tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
            _tokenizer.pad_token = _tokenizer.eos_token

            _model = AutoModelForCausalLM.from_pretrained(MODEL_NAME)
            _model.eval()
            _model.to(device)

            logger.info("Model loaded successfully: %s", MODEL_NAME)
            return _model, _tokenizer

        except Exception as e:
            logger.warning("Could not load model, activating demo mode: %s", e)
            _demo_mode = True
            return None, None


def get_model():
    """Return the cached model and tokenizer, loading if needed."""
    return load_model()
