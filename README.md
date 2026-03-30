---
title: AI Hallucination Visualizer
emoji: "\U0001F50D"
colorFrom: blue
colorTo: red
sdk: docker
app_port: 7860
pinned: true
license: mit
short_description: Mapping uncertainty in language model outputs
---

# AI Hallucination Visualizer

Mapping Uncertainty in Language Models

An interactive system that exposes where and how a language model becomes unreliable. It generates text using a local GPT-2 model, extracts per-token confidence scores, and visualizes the results with color-coded tokens and probability charts.

**Core insight: confidence does not equal correctness.**

## Features

- **Token-level confidence scoring** using log probabilities from GPT-2
- **Color-coded output** highlighting high, medium, and low confidence tokens
- **Interactive confidence chart** showing probability across generated tokens
- **Hover tooltips** displaying exact probability and top alternative tokens
- **Comparison mode** for side-by-side analysis of two prompts
- **Fully local** -- no external APIs, everything runs on your machine

## Architecture

```
+-------------------+        POST /generate        +-------------------+
|                   | ---------------------------> |                   |
|   React Frontend  |                              |  FastAPI Backend  |
|  (Vite + Tailwind |                              |                   |
|    + Recharts)    | <--------------------------- |  GPT-2 via HF     |
|                   |   { tokens, confidence,      |  Transformers     |
+-------------------+     probabilities, alts }    +-------------------+
```

**Backend pipeline:**
1. Tokenize input prompt
2. Run `model.generate()` with `output_scores=True`
3. Extract per-token log probabilities via `compute_transition_scores`
4. Classify confidence: >0.6 high, 0.3-0.6 medium, <0.3 low
5. Collect top-5 alternative tokens at each position
6. Return structured JSON response

**Frontend rendering:**
1. Display tokens as inline spans with confidence-based background colors
2. Render a line chart of probability values across token positions
3. Show tooltips with probability details and alternatives on hover

## Prerequisites

- Python 3.10+
- Node.js 18+
- 2GB+ free disk space (for the GPT-2 model weights)

## Setup

### Backend

```bash
cd src/backend
pip install -r ../../requirements.txt
uvicorn main:app --reload
```

The API server starts at `http://localhost:8000`. The model downloads automatically on first launch.

### Frontend

```bash
cd src/frontend
npm install
npm run dev
```

The dev server starts at `http://localhost:5173` and proxies API requests to the backend.

## Demo

1. Start the backend server
2. Start the frontend dev server
3. Open `http://localhost:5173` in your browser
4. Enter a prompt like "The capital of France is" and click Generate
5. Observe the color-coded tokens and confidence chart
6. Hover over tokens to see probabilities and alternatives
7. Toggle Comparison Mode to analyze two prompts side by side

## Project Structure

```
src/
  backend/
    main.py              # FastAPI application entry point
    api/
      routes.py          # API endpoint definitions
    core/
      model_loader.py    # Model and tokenizer loading
      inference.py       # Text generation with score extraction
      probability.py     # Token probability computation
      confidence.py      # Confidence classification logic
    schemas/
      response.py        # Pydantic request/response models
  frontend/
    pages/
      index.jsx          # Main application page
    components/
      PromptInput.jsx    # Text input and controls
      TokenViewer.jsx    # Color-coded token display
      ConfidenceChart.jsx # Probability line chart
      ComparisonView.jsx # Side-by-side comparison layout
    utils/
      api.js             # API client functions
```

## License

MIT. See [LICENSE](LICENSE) for details.
