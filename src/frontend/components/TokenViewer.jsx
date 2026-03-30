/**
 * File: TokenViewer.jsx
 * Purpose: Render generated tokens as color-coded inline spans with hover
 *          tooltips showing probability and alternative tokens.
 */

import { useState } from "react";

const CONFIDENCE_COLORS = {
  high: "bg-green-200 hover:bg-green-300",
  medium: "bg-yellow-200 hover:bg-yellow-300",
  low: "bg-red-200 hover:bg-red-300",
};

export default function TokenViewer({ tokens }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (!tokens || tokens.length === 0) return null;

  return (
    <div className="relative">
      <h3 className="text-sm font-medium text-gray-500 mb-2">Generated Tokens</h3>
      <div className="leading-relaxed text-base font-mono flex flex-wrap">
        {tokens.map((token, idx) => (
          <span
            key={idx}
            className="relative"
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <span
              className={`inline-block rounded px-0.5 cursor-default
                ${CONFIDENCE_COLORS[token.confidence]}`}
            >
              {token.text}
            </span>

            {hoveredIndex === idx && <Tooltip token={token} />}
          </span>
        ))}
      </div>

      <Legend />
    </div>
  );
}

function Tooltip({ token }) {
  return (
    <div
      className="absolute bottom-full left-0 z-10 mb-1 w-52 rounded-md
                 border border-gray-200 bg-white p-2 shadow-lg text-xs"
    >
      <div className="font-medium mb-1 truncate">
        Token: <span className="font-mono">{JSON.stringify(token.text)}</span>
      </div>
      <div>Probability: {(token.probability * 100).toFixed(1)}%</div>
      <div>Log prob: {token.log_probability.toFixed(4)}</div>
      <div className="capitalize">Confidence: {token.confidence}</div>

      {token.top_alternatives.length > 0 && (
        <div className="mt-1.5 pt-1.5 border-t border-gray-100">
          <div className="font-medium mb-0.5">Alternatives:</div>
          {token.top_alternatives.map((alt, i) => (
            <div key={i} className="flex justify-between font-mono">
              <span className="truncate mr-2">{JSON.stringify(alt.text)}</span>
              <span className="text-gray-500 shrink-0">
                {(alt.probability * 100).toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Legend() {
  return (
    <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
      <span className="flex items-center gap-1">
        <span className="inline-block w-3 h-3 rounded bg-green-200" /> High (&gt;60%)
      </span>
      <span className="flex items-center gap-1">
        <span className="inline-block w-3 h-3 rounded bg-yellow-200" /> Medium (30-60%)
      </span>
      <span className="flex items-center gap-1">
        <span className="inline-block w-3 h-3 rounded bg-red-200" /> Low (&lt;30%)
      </span>
    </div>
  );
}
