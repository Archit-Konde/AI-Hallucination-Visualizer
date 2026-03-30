/**
 * File: api.js
 * Purpose: API client for communicating with the backend generation endpoint.
 */

const API_BASE = import.meta.env.VITE_API_URL || "";

export async function generateTokens(prompt, maxTokens = 50, temperature = 1.0) {
  const response = await fetch(`${API_BASE}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt,
      max_tokens: maxTokens,
      temperature,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || `Request failed with status ${response.status}`);
  }

  return response.json();
}
