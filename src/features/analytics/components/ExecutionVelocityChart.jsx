import React, { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

const MOOD_EMOJIS = {
  happy: "😊",
  sad: "😢",
  neutral: "😐",
  anxious: "😰",
  excited: "🤩",
  angry: "😡",
  grateful: "🙏",
  tired: "🥱",
  reflective: "🧘",
};

const VelocityTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const point = payload[0].payload;

  return (
    <div
      className="px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] shadow-xl backdrop-blur-md text-xs space-y-1.5"
      style={{
        background: "var(--surface-floating, var(--surface-elevated))",
        color: "var(--text-primary)",
      }}
    >
      <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-1">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          {point.fullDate}
        </span>
        {point.hasJournal && (
          <span className="text-xs" title={`Mood: ${point.mood || "logged"}`}>
            {MOOD_EMOJIS[point.mood] || "📝"}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-4">
        <span className="text-[var(--text-secondary)]">Tasks Completed:</span>
        <span className="font-mono font-bold text-[var(--accent-primary)]">
          {point.completed}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4">
        <span className="text-[var(--text-secondary)]">Journal Entry:</span>
        <span className="font-mono text-[11px] font-semibold">
          {point.hasJournal ? "Logged ✓" : "None"}
        </span>
      </div>
    </div>
  );
};

// Custom dot: highlights days where a journal entry was logged
const CustomVelocityDot = (props) => {
  const { cx, cy, payload } = props;
  if (!payload?.hasJournal || cx == null || cy == null) return null;

  return (
    <circle
      cx={cx}
      cy={cy}
      r={4}
      fill="var(--accent-secondary)"
      stroke="var(--surface-primary)"
      strokeWidth={2}
    />
  );
};

export const ExecutionVelocityChart = ({
  timeline = [],
  summary = {},
  range,
}) => {
  const chartData = useMemo(() => {
    return timeline.map((day) => {
      const dateObj = new Date(day.date + "T00:00:00");
      return {
        date: day.date,
        label:
          range === "week"
            ? dateObj.toLocaleDateString("en-US", { weekday: "short" })
            : dateObj.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              }),
        fullDate: dateObj.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        }),
        completed: day.completedCount || 0,
        hasJournal: Boolean(day.hasJournal),
        mood: day.mood?.toLowerCase() || null,
      };
    });
  }, [timeline, range]);

  const avgCompleted = useMemo(() => {
    if (!chartData.length) return 0;
    const sum = chartData.reduce((acc, d) => acc + d.completed, 0);
    return Number((sum / chartData.length).toFixed(1));
  }, [chartData]);

  return (
    <div className="h-full p-6 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border-default)] backdrop-blur-sm flex flex-col justify-between min-h-[290px] shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] block font-bold">
            Execution Velocity Map
          </span>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Daily task clearance (blue dots mark journaled days).
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-center">
          <div className="px-2.5 py-1 rounded-lg bg-[var(--surface-primary)] border border-[var(--border-subtle)] text-[10px] font-mono">
            <span className="text-[var(--text-muted)]">AVG: </span>
            <span className="text-[var(--text-primary)] font-bold">
              {avgCompleted}/day
            </span>
          </div>
          <div className="px-2.5 py-1 rounded-lg bg-[var(--surface-primary)] border border-[var(--border-subtle)] text-[10px] font-mono">
            <span className="text-[var(--text-muted)]">CLEARANCE: </span>
            <span className="text-[var(--accent-primary)] font-bold">
              {summary?.completionRate || 0}%
            </span>
          </div>
        </div>
      </div>

      <div className="h-48 w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 8, left: -24, bottom: 0 }}
          >
            <defs>
              <linearGradient id="velocityAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--accent-primary)"
                  stopOpacity={0.38}
                />
                <stop
                  offset="95%"
                  stopColor="var(--accent-primary)"
                  stopOpacity={0.0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="var(--border-default)"
            />

            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "var(--text-muted)",
                fontSize: 10,
                fontFamily: "monospace",
              }}
              interval={range === "month" ? 4 : 0}
              dy={6}
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "var(--text-muted)",
                fontSize: 10,
                fontFamily: "monospace",
              }}
            />

            <Tooltip
              content={<VelocityTooltip />}
              cursor={{
                stroke: "var(--accent-primary)",
                strokeWidth: 1,
                strokeDasharray: "4 4",
              }}
            />

            {avgCompleted > 0 && (
              <ReferenceLine
                y={avgCompleted}
                stroke="var(--accent-secondary)"
                strokeDasharray="4 4"
                strokeOpacity={0.6}
              />
            )}

            <Area
              type="monotone"
              name="Tasks Completed"
              dataKey="completed"
              stroke="var(--accent-primary)"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#velocityAreaGrad)"
              dot={<CustomVelocityDot />}
              activeDot={{
                r: 5,
                fill: "var(--accent-primary)",
                stroke: "var(--surface-primary)",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
