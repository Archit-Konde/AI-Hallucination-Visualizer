# Stage 1: Build the React frontend
FROM node:22-slim AS frontend-build

COPY src/frontend/package.json src/frontend/package-lock.json /app/frontend/
WORKDIR /app/frontend
RUN npm ci

COPY src/frontend/ /app/frontend/
RUN npm run build

# Stage 2: Python backend serving built frontend
FROM python:3.11-slim

RUN useradd -m -u 1000 appuser

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY src/backend/ /app/src/backend/
COPY src/__init__.py /app/src/__init__.py
COPY --from=frontend-build /app/frontend/dist /app/static

RUN chown -R appuser:appuser /app

USER appuser

EXPOSE 7860

CMD ["uvicorn", "src.backend.main:app", "--host", "0.0.0.0", "--port", "7860"]
