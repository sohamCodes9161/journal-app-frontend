import React from "react";

export const ChartTooltip = ({ active, payload, label, labelFormatter }) => {
  if (!active || !payload || !payload.length) return null;

  const formattedLabel = labelFormatter
    ? labelFormatter(label, payload)
    : label;

  return (
    <div
      className="px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] shadow-xl backdrop-blur-md text-xs space-y-1.5"
      style={{
        background: "var(--surface-floating, var(--surface-elevated))",
        color: "var(--text-primary)",
      }}
    >
      {formattedLabel && (
        <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-1">
          {formattedLabel}
        </div>
      )}
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: entry.color || entry.fill }}
            />
            <span className="text-[var(--text-secondary)] font-medium">
              {entry.name}:
            </span>
          </div>
          <span className="font-mono font-bold text-[var(--text-primary)]">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
};
