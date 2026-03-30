"""
File: inference.py
Purpose: Run text generation using the loaded model and return outputs
         with raw scores for probability extraction.
"""

import torch

from .model_loader import get_model, get_device


def generate_with_scores(
    prompt: str, max_tokens: int = 50, temperature: float = 1.0
):
    """
    Generate text from a prompt and return the full output object
    including per-step scores for downstream probability analysis.
    """
    model, tokenizer = get_model()
    device = get_device()

    inputs = tokenizer(prompt, return_tensors="pt").to(device)

    with torch.no_grad():
        outputs = model.generate(
            **inputs,
            max_new_tokens=max_tokens,
            temperature=temperature,
            do_sample=temperature != 1.0,
            return_dict_in_generate=True,
            output_scores=True,
        )

    return outputs
