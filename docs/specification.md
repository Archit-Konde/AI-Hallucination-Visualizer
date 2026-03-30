# System Specification

## Overview

The AI Hallucination Visualizer is a client-server application that generates text from a local language model, computes per-token confidence scores, and renders an interactive visualization of those scores alongside the generated text.

## System Components

### Backend (Python / FastAPI)

Responsibilities:
- Load and cache the GPT-2 model and tokenizer
- Accept text generation requests via REST API
- Run inference and extract raw generation scores
- Compute per-token probabilities and log probabilities
- Classify tokens by confidence level
- Extract top-k alternative tokens at each generation step
- Return structured JSON responses

### Frontend (React / Vite)

Responsibilities:
- Provide a text input interface for prompts
- Display generated tokens with confidence-based color coding
- Render a line chart of token probabilities
- Show hover tooltips with probability details and alternatives
- Support side-by-side comparison of two generation results

## API Contract

### POST /generate

**Request:**
```json
{
  "prompt": "The capital of France is",
  "max_tokens": 50,
  "temperature": 1.0
}
```

| Field       | Type   | Default | Description                        |
|-------------|--------|---------|------------------------------------|
| prompt      | string | required | Input text to continue             |
| max_tokens  | int    | 50      | Maximum tokens to generate         |
| temperature | float  | 1.0     | Sampling temperature (1.0 = greedy-like) |

**Response:**
```json
{
  "prompt": "The capital of France is",
  "tokens": [
    {
      "text": " Paris",
      "token_id": 6342,
      "probability": 0.87,
      "log_probability": -0.139,
      "confidence": "high",
      "top_alternatives": [
        {"text": " the", "probability": 0.05},
        {"text": " a", "probability": 0.02}
      ]
    }
  ],
  "metadata": {
    "model_name": "gpt2",
    "total_tokens": 20,
    "avg_confidence": 0.62,
    "generation_time_ms": 340
  }
}
```

### GET /health

Returns `{"status": "ok"}` when the server is running and the model is loaded.

## Data Flow

```
1. User enters prompt in PromptInput component
2. Frontend sends POST /generate to backend
3. Backend tokenizes prompt
4. Backend runs model.generate() with output_scores=True
5. Backend extracts transition scores via compute_transition_scores()
6. Backend converts log-probs to probabilities via exp()
7. Backend extracts top-5 alternatives at each step via softmax + topk
8. Backend classifies each token: high (>0.6), medium (0.3-0.6), low (<0.3)
9. Backend assembles and returns GenerateResponse
10. Frontend renders TokenViewer with color-coded spans
11. Frontend renders ConfidenceChart with probability line
12. User hovers over tokens to see details in tooltip
```

## Model Details

**Model:** `openai-community/gpt2` (GPT-2 Small, 124M parameters)

- Vocabulary size: 50,257 tokens (BPE)
- Context window: 1,024 tokens
- Architecture: Decoder-only transformer, 12 layers, 12 attention heads
- Size on disk: approximately 500MB

The model is loaded once at server startup and kept in memory for subsequent requests. It runs on CUDA if available, otherwise falls back to CPU.

## Confidence Computation

### Step 1: Raw Score Extraction

`model.generate()` with `output_scores=True` returns a tuple of tensors, one per generation step. Each tensor has shape `(batch_size, vocab_size)` containing raw logits.

### Step 2: Transition Scores

`model.compute_transition_scores(sequences, scores, normalize_logits=True)` computes the log probability of each actually-selected token. The `normalize_logits=True` flag applies log-softmax internally.

### Step 3: Probability Conversion

`probability = exp(log_probability)` converts each log-prob back to a [0, 1] probability value.

### Step 4: Alternative Extraction

For each generation step, apply softmax to the full logit vector, then use `torch.topk(k=5)` to get the five highest-probability tokens (excluding the selected token). Decode each token ID to text.

### Step 5: Classification

| Confidence | Condition          | Color  |
|------------|--------------------|--------|
| high       | probability > 0.6  | Green  |
| medium     | 0.3 <= probability <= 0.6 | Yellow |
| low        | probability < 0.3  | Red    |

## Frontend Component Hierarchy

```
index.jsx (state management, layout)
  PromptInput (text input, controls, comparison toggle)
  TokenViewer (color-coded token spans, hover tooltips)
  ConfidenceChart (Recharts line chart, reference lines)
  ComparisonView (two-column layout wrapper)
    TokenViewer (left result)
    ConfidenceChart (left result)
    TokenViewer (right result)
    ConfidenceChart (right result)
```

State is managed in `index.jsx` using React hooks. Each component receives data via props and is stateless except for local UI state (hover, tooltip position).
