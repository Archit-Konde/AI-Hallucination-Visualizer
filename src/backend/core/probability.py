"""
File: probability.py
Purpose: Extract per-token probabilities and top alternative tokens from
         generation output scores.
"""

import torch
import torch.nn.functional as F


TOP_K_ALTERNATIVES = 5


def extract_token_probabilities(model, tokenizer, outputs) -> list[dict]:
    """
    Given generation outputs with scores, compute per-token probabilities
    and top-k alternative tokens at each generation step.

    Returns a list of dicts, one per generated token, each containing:
    - token_id, text, probability, log_probability, top_alternatives
    """
    input_length = outputs.sequences.shape[1] - len(outputs.scores)
    generated_ids = outputs.sequences[0, input_length:]

    transition_scores = model.compute_transition_scores(
        outputs.sequences, outputs.scores, normalize_logits=True
    )

    token_data = []

    for step_idx in range(len(outputs.scores)):
        token_id = generated_ids[step_idx].item()
        log_prob = transition_scores[0, step_idx].item()
        prob = torch.exp(transition_scores[0, step_idx]).item()

        alternatives = _extract_alternatives(
            outputs.scores[step_idx][0], token_id, tokenizer
        )

        token_data.append({
            "token_id": token_id,
            "text": tokenizer.decode([token_id]),
            "probability": round(prob, 4),
            "log_probability": round(log_prob, 4),
            "top_alternatives": alternatives,
        })

    return token_data


def _extract_alternatives(
    logits: torch.Tensor, selected_id: int, tokenizer, k: int = TOP_K_ALTERNATIVES
) -> list[dict]:
    """
    Extract the top-k alternative tokens from a logit vector,
    excluding the token that was actually selected.
    """
    probs = F.softmax(logits, dim=-1)

    # Grab k+1 to account for possibly excluding the selected token
    top_values, top_indices = torch.topk(probs, k + 1)

    alternatives = []
    for value, idx in zip(top_values, top_indices):
        idx_val = idx.item()
        if idx_val == selected_id:
            continue
        alternatives.append({
            "text": tokenizer.decode([idx_val]),
            "probability": round(value.item(), 4),
        })
        if len(alternatives) >= k:
            break

    return alternatives
