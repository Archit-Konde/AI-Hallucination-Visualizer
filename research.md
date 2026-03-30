# Research Context

## What Are AI Hallucinations?

Language models generate text by predicting the next token in a sequence. At each step, the model produces a probability distribution over its vocabulary and samples or selects a token from that distribution. A hallucination occurs when the model generates text that is fluent and confident-sounding but factually incorrect or unsupported by its training data.

Hallucinations are not random errors. They emerge from the statistical patterns the model learned during training. A model may assign high probability to an incorrect completion because similar patterns appeared frequently in the training corpus, even when the specific factual claim is wrong.

## Token Probability and Uncertainty

Each token in a generated sequence has an associated probability reflecting the model's confidence in that particular choice. This probability comes from applying softmax to the raw logits (unnormalized scores) the model outputs:

```
P(token_i) = exp(logit_i) / sum(exp(logit_j) for all j in vocabulary)
```

The log probability is simply `log(P(token_i))`, which is more numerically stable for computation.

**Key relationships:**
- High probability (close to 1.0): The model strongly favors this token over alternatives
- Low probability (close to 0.0): The model is uncertain; many alternatives were similarly likely
- Uniform distribution: Maximum uncertainty, the model has no strong preference

## Why Confidence Does Not Equal Correctness

This is the central insight of the project. There are two failure modes:

1. **Low confidence, correct output**: Creative or unusual but valid text often has lower token probabilities because the model sees multiple reasonable continuations. A correct but rare fact may have low probability simply because the phrasing is uncommon.

2. **High confidence, incorrect output (confident hallucination)**: The model may assign high probability to a factually wrong token because the pattern is statistically common. For example, a model might confidently state an incorrect date or name because similar-looking patterns were frequent in training data.

These failure modes make token probability a useful signal but not a definitive classifier for hallucination detection.

## Confidence Thresholds

This project uses three tiers:

| Level  | Probability Range | Interpretation |
|--------|------------------|----------------|
| High   | > 0.6            | Model strongly favors this token |
| Medium | 0.3 - 0.6        | Moderate certainty, alternatives exist |
| Low    | < 0.3            | High uncertainty, many viable alternatives |

These thresholds are empirically chosen starting points. The optimal boundaries depend on the model, task, and domain.

## Related Work

- Kadavath, S., et al. (2022). "Language Models (Mostly) Know What They Know." arXiv:2207.05221. Demonstrates that language models have some calibration between their confidence and accuracy, but significant gaps remain.

- Lin, S., Hilton, J., & Evans, O. (2022). "Teaching Models to Express Their Uncertainty in Words." arXiv:2205.14334. Explores methods for models to verbalize their own uncertainty.

- Manakul, P., Liusie, A., & Gales, M.J.F. (2023). "SelfCheckGPT: Zero-Resource Black-Box Hallucination Detection for Generative Large Language Models." arXiv:2303.08896. Proposes detecting hallucinations by checking consistency across multiple samples.

- Xiao, Y., & Wang, W.Y. (2021). "On Hallucination and Predictive Uncertainty in Conditional Language Generation." arXiv:2103.15025. Analyzes the relationship between predictive uncertainty and hallucination in conditional generation tasks.

## Limitations of This Approach

- Token-level probability alone cannot distinguish correct low-confidence outputs from genuine hallucinations
- The confidence thresholds are heuristic and not calibrated to a specific task
- GPT-2 is a relatively small model; larger models may exhibit different confidence patterns
- This tool visualizes uncertainty but does not perform fact-checking or verification
- Greedy/sampling strategies affect the probability distribution at each step
