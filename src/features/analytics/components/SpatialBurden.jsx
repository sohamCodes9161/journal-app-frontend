import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { ChartTooltip } from "./ChartTooltip";

export const SpatialBurden = ({ distribution }) => {
  const today = distribution?.today || 0;
  const week = distribution?.week || 0;
  const later = distribution?.later || 0;
  const totalOpen = today + week + later;

  const chartData =
    totalOpen > 0
      ? [
          { name: "Today", value: today, color: "var(--accent-primary)" },
          { name: "This Week", value: week, color: "var(--accent-secondary)" },
          { name: "Later", value: later, color: "var(--text-muted)" },
        ]
      : [
          {
            name: "No Active Items",
            value: 1,
            color: "var(--surface-elevated)",
          },
        ];

  return (
    <div className="h-full flex flex-col justify-between p-6 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border-default)] shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] block font-bold">
            Cognitive Overhead
          </span>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Active workload horizon
          </p>
        </div>
        <span className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-[var(--surface-primary)] text-[var(--text-secondary)] border border-[var(--border-subtle)] font-bold">
          {totalOpen} Active
        </span>
      </div>

      {/* Recharts Donut Chart */}
      <div className="h-44 w-full relative my-2">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={72}
              paddingAngle={totalOpen > 0 ? 4 : 0}
              dataKey="value"
              stroke="none"
              cornerRadius={6}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            {totalOpen > 0 && <Tooltip content={<ChartTooltip />} />}
          </PieChart>
        </ResponsiveContainer>

        {/* Center Total Readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {totalOpen}
          </span>
          <span className="text-[9px] font-mono uppercase tracking-widest text-[var(--text-muted)]">
            Queued
          </span>
        </div>
      </div>

      {/* Compact Legend Breakdown */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--border-subtle)]">
        <div className="bg-[var(--surface-primary)] border border-[var(--border-subtle)] rounded-xl p-2 text-center">
          <div className="flex items-center justify-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
            <span className="text-sm font-bold text-[var(--text-primary)]">
              {today}
            </span>
          </div>
          <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase block mt-0.5">
            Today
          </span>
        </div>

        <div className="bg-[var(--surface-primary)] border border-[var(--border-subtle)] rounded-xl p-2 text-center">
          <div className="flex items-center justify-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-secondary)]" />
            <span className="text-sm font-bold text-[var(--text-primary)]">
              {week}
            </span>
          </div>
          <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase block mt-0.5">
            Week
          </span>
        </div>

        <div className="bg-[var(--surface-primary)] border border-[var(--border-subtle)] rounded-xl p-2 text-center">
          <div className="flex items-center justify-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)]" />
            <span className="text-sm font-bold text-[var(--text-primary)]">
              {later}
            </span>
          </div>
          <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase block mt-0.5">
            Later
          </span>
        </div>
      </div>
    </div>
  );
};
