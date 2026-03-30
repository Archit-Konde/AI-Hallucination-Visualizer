/**
 * File: PromptInput.jsx
 * Purpose: Text input area with generation controls and comparison mode toggle.
 */

import { useState } from "react";
import InfoTooltip from "./InfoTooltip.jsx";

const PLACEHOLDER = "Enter a prompt, e.g. 'The capital of France is'";

export default function PromptInput({
  onSubmit,
  isLoading,
  comparisonMode,
  onToggleComparison,
}) {
  const [prompt, setPrompt] = useState("");
  const [maxTokens, setMaxTokens] = useState(50);
  const [temperature, setTemperature] = useState(1.0);

  function handleSubmit(e) {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;
    onSubmit(prompt.trim(), maxTokens, temperature);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder={PLACEHOLDER}
        rows={3}
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
                   focus:border-blue-500 focus:ring-1 focus:ring-blue-500
                   resize-none"
      />

      <div className="flex items-center gap-4 flex-wrap">
        <label className="flex items-center gap-1.5 text-sm text-gray-600">
          Max tokens
          <InfoTooltip text="The maximum number of tokens (roughly words or word-pieces) the model will generate. More tokens means longer output but takes more time." />
          <input
            type="number"
            value={maxTokens}
            onChange={(e) => setMaxTokens(Number(e.target.value))}
            min={1}
            max={200}
            className="w-16 rounded border border-gray-300 px-2 py-1 text-sm"
          />
        </label>

        <label className="flex items-center gap-1.5 text-sm text-gray-600">
          Temperature
          <InfoTooltip text="Controls randomness in generation. Low values (0.1-0.5) make the model stick with its top choices. High values (1.0-2.0) spread probability across more tokens, making output more creative but less coherent." />
          <input
            type="range"
            value={temperature}
            onChange={(e) => setTemperature(Number(e.target.value))}
            min={0.1}
            max={2.0}
            step={0.1}
            className="w-24"
          />
          <span className="w-8 text-xs">{temperature.toFixed(1)}</span>
        </label>

        <button
          type="button"
          onClick={onToggleComparison}
          className={`rounded px-3 py-1.5 text-sm font-medium transition
            ${comparisonMode
              ? "bg-blue-100 text-blue-700 border border-blue-300"
              : "bg-gray-100 text-gray-600 border border-gray-300"
            }`}
        >
          Compare
        </button>

        <button
          type="submit"
          disabled={isLoading || !prompt.trim()}
          className="ml-auto rounded bg-blue-600 px-4 py-1.5 text-sm font-medium
                     text-white hover:bg-blue-700 disabled:opacity-50
                     disabled:cursor-not-allowed transition"
        >
          {isLoading ? "Generating..." : "Generate"}
        </button>
      </div>
    </form>
  );
}
