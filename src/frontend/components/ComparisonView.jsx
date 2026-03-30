/**
 * File: ComparisonView.jsx
 * Purpose: Side-by-side layout for comparing two generation results,
 *          each with its own TokenViewer and ConfidenceChart.
 */

import TokenViewer from "./TokenViewer.jsx";
import ConfidenceChart from "./ConfidenceChart.jsx";

export default function ComparisonView({ result1, result2 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ComparisonColumn label="Result A" result={result1} />
      <ComparisonColumn label="Result B" result={result2} />
    </div>
  );
}

function ComparisonColumn({ label, result }) {
  if (!result) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 p-6
                      flex items-center justify-center text-sm text-gray-400">
        {label}: Submit a prompt to see results
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-sm font-medium text-gray-500">
        {label}
        <span className="ml-2 text-xs text-gray-400">
          {result.metadata.total_tokens} tokens,{" "}
          {result.metadata.generation_time_ms.toFixed(0)}ms
        </span>
      </div>
      <TokenViewer tokens={result.tokens} />
      <ConfidenceChart tokens={result.tokens} />
    </div>
  );
}
