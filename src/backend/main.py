"""
File: main.py
Purpose: FastAPI application entry point. Configures CORS, registers routes,
         triggers model loading at startup, and serves the built frontend
         when deployed as a single container.
"""

import os
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from .api.routes import router
from .core.model_loader import load_model

STATIC_DIR = Path(__file__).resolve().parent.parent.parent / "static"


@asynccontextmanager
async def lifespan(app: FastAPI):
    load_model()
    yield


app = FastAPI(
    title="AI Hallucination Visualizer",
    description="API for generating text with token-level confidence analysis",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://architechs-ai-hallucination-visualizer.hf.space",
    ],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

app.include_router(router)

# Serve built frontend assets when running in Docker / production
if STATIC_DIR.is_dir():
    assets_dir = STATIC_DIR / "assets"
    if assets_dir.is_dir():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")

    @app.get("/")
    async def serve_index():
        return FileResponse(str(STATIC_DIR / "index.html"))

    @app.get("/{path:path}")
    async def serve_spa(path: str):
        # Resolve and validate the path stays within STATIC_DIR
        file_path = (STATIC_DIR / path).resolve()
        if file_path.is_file() and str(file_path).startswith(str(STATIC_DIR.resolve())):
            return FileResponse(str(file_path))
        return FileResponse(str(STATIC_DIR / "index.html"))
