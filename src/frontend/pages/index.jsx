/**
 * File: index.jsx
 * Purpose: Main application page. Manages state for prompt input, generation
 *          results, and comparison mode. Orchestrates all child components.
 */

import { useState } from "react";
import PromptInput from "../components/PromptInput.jsx";
import TokenViewer from "../components/TokenViewer.jsx";
import ConfidenceChart from "../components/ConfidenceChart.jsx";
import ComparisonView from "../components/ComparisonView.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import ResultsExplainer from "../components/ResultsExplainer.jsx";
import { generateTokens } from "../utils/api.js";

export default function App() {
  const [result1, setResult1] = useState(null);
  const [result2, setResult2] = useState(null);
  const [isLoading1, setIsLoading1] = useState(false);
  const [isLoading2, setIsLoading2] = useState(false);
  const [error1, setError1] = useState(null);
  const [error2, setError2] = useState(null);
  const [comparisonMode, setComparisonMode] = useState(false);

  async function handleGenerate(prompt, maxTokens, temperature, slot = 1) {
    const setResult = slot === 1 ? setResult1 : setResult2;
    const setLoading = slot === 1 ? setIsLoading1 : setIsLoading2;
    const setError = slot === 1 ? setError1 : setError2;

    setLoading(true);
    setError(null);

    try {
      const data = await generateTokens(prompt, maxTokens, temperature);
      setResult(data);
    } catch (err) {
      setError(err.message);
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            AI Hallucination Visualizer
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Mapping uncertainty in language model outputs.
            Confidence does not equal correctness.
          </p>
        </header>

        <HowItWorks />

        <section className="mb-6">
          <PromptInput
            onSubmit={(prompt, maxTokens, temp) =>
              handleGenerate(prompt, maxTokens, temp, 1)
            }
            isLoading={isLoading1}
            comparisonMode={comparisonMode}
            onToggleComparison={() => setComparisonMode((prev) => !prev)}
          />
        </section>

        {comparisonMode && (
          <section className="mb-6">
            <div className="text-xs font-medium text-gray-400 mb-2">
              Comparison Prompt
            </div>
            <PromptInput
              onSubmit={(prompt, maxTokens, temp) =>
                handleGenerate(prompt, maxTokens, temp, 2)
              }
              isLoading={isLoading2}
              comparisonMode={comparisonMode}
              onToggleComparison={() => setComparisonMode((prev) => !prev)}
            />
          </section>
        )}

        {error1 && <ErrorBanner message={error1} />}
        {error2 && <ErrorBanner message={error2} />}

        {comparisonMode ? (
          <ComparisonView result1={result1} result2={result2} />
        ) : (
          result1 && (
            <div className="space-y-6">
              <ResultsExplainer />
              <TokenViewer tokens={result1.tokens} />
              <ConfidenceChart tokens={result1.tokens} />
              <MetadataBar metadata={result1.metadata} />
            </div>
          )
        )}
      </div>
    </div>
  );
}

function ErrorBanner({ message }) {
  return (
    <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-2
                    text-sm text-red-700">
      {message}
    </div>
  );
}

function MetadataBar({ metadata }) {
  return (
    <div className="flex items-center gap-4 text-xs text-gray-600 pt-2
                    border-t border-gray-200">
      <span>Model: {metadata.model_name}</span>
      <span>Tokens: {metadata.total_tokens}</span>
      <span>Avg confidence: {(metadata.avg_confidence * 100).toFixed(1)}%</span>
      <span>Time: {metadata.generation_time_ms.toFixed(0)}ms</span>
    </div>
  );
}
