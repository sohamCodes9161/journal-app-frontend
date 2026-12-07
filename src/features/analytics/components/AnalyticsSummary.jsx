import React from "react";
import { motion } from "framer-motion";
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import {
  analyticsContainerVariants,
  kpiCardVariants,
} from "../utils/analyticsMotion";

export const AnalyticsSummary = ({ summary, mindset }) => {
  const focusRate = Math.min(
    100,
    Math.max(0, summary?.northStarSuccessRate || 0)
  );

  const getLifespanInsight = (days) => {
    if (!days || days === 0) return "No operational lag detected.";
    if (days < 1)
      return "Outstanding execution velocity. You clear tasks almost immediately.";
    if (days <= 3)
      return "Healthy turnaround. Your items resolve within a manageable window.";
    return "High operational drag. Lingering items are creating mental background noise.";
  };

  const radialData = [{ name: "Focus", value: focusRate }];

  return (
    <div className="space-y-4">
      <h2 className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] font-bold">
        Core Performance Drivers
      </h2>

      <motion.div
        variants={analyticsContainerVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {/* Metric 1: North Star Focus with Radial Progress Ring */}
        <motion.div
          variants={kpiCardVariants}
          whileHover={{ y: -2, transition: { duration: 0.18 } }}
          className="p-5 rounded-2xl bg-[var(--surface-primary)] border border-[var(--border-default)] flex items-center justify-between min-h-[144px] shadow-sm transition-colors hover:border-[var(--border-strong)]"
        >
          <div className="flex flex-col justify-between h-full pr-2">
            <span className="text-[var(--text-secondary)] text-xs font-medium tracking-wide">
              North Star Focus
            </span>
            <div className="my-2">
              <span className="text-3xl font-bold tracking-tight text-[var(--success, #22C55E)]">
                {focusRate}%
              </span>
            </div>
            <span className="text-[11px] text-[var(--text-muted)] leading-snug">
              Completion accuracy on pinned priority items.
            </span>
          </div>

          <div className="w-20 h-20 shrink-0 relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="72%"
                outerRadius="100%"
                barSize={7}
                data={radialData}
                startAngle={90}
                endAngle={-270}
              >
                <PolarAngleAxis
                  type="number"
                  domain={[0, 100]}
                  angleAxisId={0}
                  tick={false}
                />
                <RadialBar
                  background={{ fill: "var(--surface-elevated)" }}
                  dataKey="value"
                  cornerRadius={10}
                  fill="var(--success, #22C55E)"
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[10px] font-mono font-bold text-[var(--text-muted)]">
                KPI
              </span>
            </div>
          </div>
        </motion.div>

        {/* Metric 2: Intention Lifespan */}
        <motion.div
          variants={kpiCardVariants}
          whileHover={{ y: -2, transition: { duration: 0.18 } }}
          className="p-5 rounded-2xl bg-[var(--surface-primary)] border border-[var(--border-default)] flex flex-col justify-between min-h-[144px] shadow-sm transition-colors hover:border-[var(--border-strong)]"
        >
          <span className="text-[var(--text-secondary)] text-xs font-medium tracking-wide">
            Intention Lifespan
          </span>
          <div className="my-2 flex items-baseline gap-1.5">
            <span className="text-4xl font-bold tracking-tight text-[var(--warning, #F59E0B)]">
              {summary?.avgTaskLifespanDays || 0}
            </span>
            <span className="text-xs font-mono text-[var(--text-muted)] uppercase">
              days
            </span>
          </div>
          <span className="text-[11px] text-[var(--text-secondary)] italic line-clamp-2">
            "{getLifespanInsight(summary?.avgTaskLifespanDays)}"
          </span>
        </motion.div>

        {/* Metric 3: Dominant Resonance */}
        <motion.div
          variants={kpiCardVariants}
          whileHover={{ y: -2, transition: { duration: 0.18 } }}
          className="p-5 rounded-2xl bg-[var(--surface-primary)] border border-[var(--border-default)] flex flex-col justify-between min-h-[144px] shadow-sm transition-colors hover:border-[var(--border-strong)]"
        >
          <span className="text-[var(--text-secondary)] text-xs font-medium tracking-wide">
            Dominant Resonance
          </span>
          <div className="my-2">
            <span className="text-3xl font-bold capitalize tracking-tight text-[var(--accent-primary)]">
              {mindset?.dominantMood || "Neutral"}
            </span>
          </div>
          <span className="text-[11px] text-[var(--text-muted)]">
            Primary baseline across {mindset?.journalCount || 0} active entries.
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
};
