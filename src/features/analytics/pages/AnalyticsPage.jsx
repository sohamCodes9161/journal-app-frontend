import React from "react";
import { motion } from "framer-motion";
import { useAnalytics } from "../hooks/useAnalytics";
import { AnalyticsSummary } from "../components/AnalyticsSummary";
import { SpatialBurden } from "../components/SpatialBurden";
import { ExecutionVelocityChart } from "../components/ExecutionVelocityChart";
import { TimelineMatrix } from "../components/TimelineMatrix";
import {
  analyticsContainerVariants,
  analyticsSectionVariants,
} from "../utils/analyticsMotion";

export const AnalyticsPage = () => {
  const { range, setRange, data, isLoading, error } = useAnalytics("week");

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center space-y-4">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-[var(--border-strong)] border-t-[var(--accent-primary)]" />
        <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] animate-pulse">
          Synthesizing performance models...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-12 p-4 rounded-xl bg-[var(--danger)]/10 border border-[var(--danger)]/30 text-center">
        <p className="font-mono text-xs text-[var(--danger)]">{error}</p>
      </div>
    );
  }

  const { summary, mindset, spatialDistribution, timeline } = data;

  return (
    <div className="h-full overflow-y-auto px-4 py-8 pb-24 text-[var(--text-primary)] antialiased selection:bg-[var(--accent-primary)]/30">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* HEADER CONTROLS */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-default)] pb-6"
        >
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
              Workspace Insights
            </h1>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              Behavioral analysis, execution velocity, and mental resonance
              tracking.
            </p>
          </div>

          {/* Animated Segmented Controls */}
          <div className="flex items-center self-start sm:self-center bg-[var(--surface-secondary)] border border-[var(--border-subtle)] p-1 rounded-xl shadow-inner backdrop-blur-md">
            {[
              { id: "week", label: "7 Days" },
              { id: "month", label: "30 Days" },
            ].map((tab) => {
              const isSelected = range === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setRange(tab.id)}
                  className={`relative px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-200 ${
                    isSelected
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeRangePill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-[var(--surface-elevated)] shadow-sm border border-[var(--border-default)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* STAGGERED DASHBOARD BODY */}
        <motion.div
          key={range}
          variants={analyticsContainerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* ROW 1: CORE PERFORMANCE METRICS MODULE */}
          <motion.div variants={analyticsSectionVariants}>
            <AnalyticsSummary summary={summary} mindset={mindset} />
          </motion.div>

          {/* ROW 2: COGNITIVE BURDEN DONUT & EXECUTION VELOCITY AREA CHART */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div
              variants={analyticsSectionVariants}
              className="lg:col-span-1"
            >
              <SpatialBurden distribution={spatialDistribution} />
            </motion.div>

            <motion.div
              variants={analyticsSectionVariants}
              className="lg:col-span-2"
            >
              <ExecutionVelocityChart
                timeline={timeline}
                summary={summary}
                range={range}
              />
            </motion.div>
          </div>

          {/* ROW 3: CONTINUOUS BEHAVIORAL ALIGNMENT & MOOD CORRELATION */}
          <motion.div variants={analyticsSectionVariants}>
            <TimelineMatrix timeline={timeline} range={range} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
