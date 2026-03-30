/**
 * File: ConfidenceChart.jsx
 * Purpose: Line chart displaying per-token probability with confidence
 *          threshold reference lines using Recharts.
 */

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";

export default function ConfidenceChart({ tokens }) {
  if (!tokens || tokens.length === 0) return null;

  const data = tokens.map((token, idx) => ({
    index: idx,
    label: token.text.trim() || token.text,
    probability: token.probability,
  }));

  return (
    <div>
      <h3 className="text-sm font-medium text-gray-500 mb-2">
        Confidence Over Token Position
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 10, right: 20, bottom: 40, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 10, fill: "#6b7280" }}
            angle={-45}
            textAnchor="end"
            interval={0}
            height={60}
          />
          <YAxis
            domain={[0, 1]}
            tick={{ fontSize: 11, fill: "#6b7280" }}
            tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
          />
          <Tooltip content={<ChartTooltip />} />
          <ReferenceLine
            y={0.6}
            stroke="#22c55e"
            strokeDasharray="4 4"
            label={{ value: "High", position: "right", fontSize: 10, fill: "#22c55e" }}
          />
          <ReferenceLine
            y={0.3}
            stroke="#ef4444"
            strokeDasharray="4 4"
            label={{ value: "Low", position: "right", fontSize: 10, fill: "#ef4444" }}
          />
          <Line
            type="monotone"
            dataKey="probability"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ r: 3, fill: "#3b82f6" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function ChartTooltip({ active, payload }) {
  if (!active || !payload || !payload[0]) return null;

  const { label, probability } = payload[0].payload;
  return (
    <div className="rounded border border-gray-200 bg-white px-3 py-2 shadow text-xs">
      <div className="font-mono font-medium">{JSON.stringify(label)}</div>
      <div className="text-gray-600">
        Probability: {(probability * 100).toFixed(1)}%
      </div>
    </div>
  );
}
