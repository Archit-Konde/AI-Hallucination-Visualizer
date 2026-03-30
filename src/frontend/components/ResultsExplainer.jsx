/**
 * File: ResultsExplainer.jsx
 * Purpose: Brief contextual guide that appears above generation results,
 *          explaining what the visualizations mean and what to look for.
 */

import { useState } from "react";

export default function ResultsExplainer() {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div className="mb-4 rounded-lg border border-blue-100 bg-blue-50/50 px-4 py-3
                    text-sm text-gray-600 relative">
      <button
        type="button"
        onClick={() => setIsDismissed(true)}
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600
                   text-xs leading-none p-1 transition"
        aria-label="Dismiss"
      >
        &#10005;
      </button>

      <p className="font-medium text-gray-700 mb-1.5">Reading the results</p>

      <ul className="space-y-1 text-xs leading-relaxed">
        <li className="flex items-start gap-2">
          <span className="inline-block w-2.5 h-2.5 mt-0.5 rounded bg-green-200
                          shrink-0" />
          <span>
            <strong>Green tokens</strong> had high model confidence -- the model
            strongly favored this word. Common for function words like "the" or "is."
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="inline-block w-2.5 h-2.5 mt-0.5 rounded bg-yellow-200
                          shrink-0" />
          <span>
            <strong>Yellow tokens</strong> had moderate confidence. The model saw
            a few plausible options. Hover to see what else it considered.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="inline-block w-2.5 h-2.5 mt-0.5 rounded bg-red-200
                          shrink-0" />
          <span>
            <strong>Red tokens</strong> had low confidence -- the model was
            guessing. These are the most likely to be hallucinated.
          </span>
        </li>
      </ul>

      <p className="mt-2 text-xs text-gray-500 italic">
        Watch for green tokens that seem wrong -- those are confident
        hallucinations, and they are what makes AI safety tricky.
      </p>
    </div>
  );
}
