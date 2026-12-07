import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import { ChartTooltip } from "./ChartTooltip";

const MOOD_THEME_MAP = {
  happy: {
    emoji: "😊",
    label: "Happy",
    color: "border-emerald-500/40 bg-emerald-500/10 text-emerald-500",
    dot: "bg-emerald-500",
  },
  sad: {
    emoji: "😢",
    label: "Sad",
    color: "border-blue-500/40 bg-blue-500/10 text-blue-500",
    dot: "bg-blue-500",
  },
  neutral: {
    emoji: "😐",
    label: "Neutral",
    color:
      "border-[var(--border-strong)] bg-[var(--surface-secondary)] text-[var(--text-secondary)]",
    dot: "bg-[var(--text-secondary)]",
  },
  anxious: {
    emoji: "😰",
    label: "Anxious",
    color: "border-amber-500/40 bg-amber-500/10 text-amber-500",
    dot: "bg-amber-500",
  },
  excited: {
    emoji: "🤩",
    label: "Excited",
    color: "border-pink-500/40 bg-pink-500/10 text-pink-500",
    dot: "bg-pink-500",
  },
  angry: {
    emoji: "😡",
    label: "Angry",
    color: "border-rose-500/40 bg-rose-500/10 text-rose-500",
    dot: "bg-rose-500",
  },
  grateful: {
    emoji: "🙏",
    label: "Grateful",
    color: "border-teal-500/40 bg-teal-500/10 text-teal-500",
    dot: "bg-teal-500",
  },
  tired: {
    emoji: "🥱",
    label: "Tired",
    color: "border-violet-500/40 bg-violet-500/10 text-violet-500",
    dot: "bg-violet-500",
  },
  reflective: {
    emoji: "🧘",
    label: "Reflective",
    color: "border-indigo-500/40 bg-indigo-500/10 text-indigo-500",
    dot: "bg-indigo-500",
  },
};

export const TimelineMatrix = ({ timeline = [], range = "week" }) => {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState(null);

  const isMonthView = range === "month" || timeline.length > 10;

  const handleDayClick = (day) => {
    if (day.hasJournal) {
      navigate(`/app/journals?date=${day.date}`);
    }
  };

  const toggleMoodFilter = (moodKey) => {
    if (!moodKey) return;
    setSelectedMood((prev) => (prev === moodKey ? null : moodKey));
  };

  // Aggregate Mood vs. Productivity correlation for Recharts
  const moodStats = useMemo(() => {
    const map = {};
    timeline.forEach((day) => {
      if (!day.hasJournal && !day.mood) return;
      const key = (day.mood || "neutral").toLowerCase();
      if (!map[key]) {
        const meta = MOOD_THEME_MAP[key] || { emoji: "📝", label: key };
        map[key] = {
          moodKey: key,
          mood: `${meta.emoji} ${meta.label}`,
          entries: 0,
          tasksCompleted: 0,
        };
      }
      map[key].entries += 1;
      map[key].tasksCompleted += day.completedCount || 0;
    });
    return Object.values(map);
  }, [timeline]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] font-bold">
          Consistency & Emotional Resonance
        </h2>

        <div className="flex items-center gap-3">
          {selectedMood && (
            <button
              onClick={() => setSelectedMood(null)}
              className="flex items-center gap-1.5 text-[10px] font-mono px-2.5 py-1 rounded-lg bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] border border-[var(--accent-primary)]/30 hover:bg-[var(--accent-primary)]/25 transition-colors"
            >
              <span>
                Filter: {MOOD_THEME_MAP[selectedMood]?.emoji || "📝"}{" "}
                <strong className="capitalize">{selectedMood}</strong>
              </span>
              <span className="font-bold ml-1">✕</span>
            </button>
          )}
          <span className="text-[10px] font-mono text-[var(--text-muted)]">
            {moodStats.length > 0
              ? "Click a bar to filter mood • Click a day to open entry"
              : "Click any journaled day to inspect entry"}
          </span>
        </div>
      </div>

      {/* Mood Correlation Bar Chart */}
      {moodStats.length > 0 && (
        <div className="p-6 rounded-2xl bg-[var(--surface-primary)] border border-[var(--border-default)] shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] font-bold block">
                Mood vs. Execution Correlation
              </span>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Click any mood bar to highlight matching days in the matrix
                below.
              </p>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-mono">
              <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                <span className="w-2 h-2 rounded-sm bg-[var(--accent-primary)]" />
                Journal Days
              </span>
              <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                <span className="w-2 h-2 rounded-sm bg-[var(--accent-secondary)]" />
                Tasks Done
              </span>
            </div>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={moodStats}
                margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
                barGap={6}
                onClick={(state) => {
                  const clickedKey =
                    state?.activePayload?.[0]?.payload?.moodKey;
                  if (clickedKey) toggleMoodFilter(clickedKey);
                }}
                className="cursor-pointer"
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="var(--border-default)"
                />
                <XAxis
                  dataKey="mood"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
                  dy={4}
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
                  content={<ChartTooltip />}
                  cursor={{ fill: "var(--surface-secondary)", opacity: 0.5 }}
                />
                <Bar
                  name="Journal Days"
                  dataKey="entries"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={32}
                >
                  {moodStats.map((entry) => {
                    const isDimmed =
                      selectedMood && selectedMood !== entry.moodKey;
                    return (
                      <Cell
                        key={`entries-${entry.moodKey}`}
                        fill="var(--accent-primary)"
                        fillOpacity={isDimmed ? 0.25 : 1}
                      />
                    );
                  })}
                </Bar>
                <Bar
                  name="Tasks Done"
                  dataKey="tasksCompleted"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={32}
                >
                  {moodStats.map((entry) => {
                    const isDimmed =
                      selectedMood && selectedMood !== entry.moodKey;
                    return (
                      <Cell
                        key={`tasks-${entry.moodKey}`}
                        fill="var(--accent-secondary)"
                        fillOpacity={isDimmed ? 0.25 : 1}
                      />
                    );
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Adaptive Calendar Matrix: Compact 30-Day Heatmap vs. Rich 7-Day Cards */}
      <div className="p-6 rounded-2xl bg-[var(--surface-primary)] border border-[var(--border-default)] shadow-sm backdrop-blur-sm">
        {isMonthView ? (
          /* COMPACT 30-DAY HEATMAP GRID */
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)] pb-1">
              <span>30-DAY ACTIVITY & MOOD HEATMAP</span>
              <div className="flex items-center gap-2">
                <span>Less</span>
                <span className="w-2.5 h-2.5 rounded-sm bg-[var(--surface-secondary)] border border-[var(--border-subtle)]" />
                <span className="w-2.5 h-2.5 rounded-sm bg-[var(--accent-primary)]/30" />
                <span className="w-2.5 h-2.5 rounded-sm bg-[var(--accent-primary)]/65" />
                <span className="w-2.5 h-2.5 rounded-sm bg-[var(--accent-primary)]" />
                <span>More</span>
              </div>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-2">
              {timeline.map((day) => {
                const dateObj = new Date(day.date + "T00:00:00");
                const dayNum = dateObj.toLocaleDateString("en-US", {
                  day: "numeric",
                });
                const monthShort = dateObj.toLocaleDateString("en-US", {
                  month: "short",
                });
                const dayMoodKey = (day.mood || "neutral").toLowerCase();
                const moodConfig = MOOD_THEME_MAP[dayMoodKey] || {
                  emoji: "📝",
                  color:
                    "border-[var(--border-subtle)] bg-[var(--surface-secondary)]",
                };

                const matchesMood =
                  !selectedMood ||
                  (day.hasJournal && dayMoodKey === selectedMood);

                // Heatmap intensity based on completed tasks
                let intensityClass =
                  "bg-[var(--surface-secondary)] border-[var(--border-subtle)]";
                if (day.completedCount >= 4) {
                  intensityClass =
                    "bg-[var(--accent-primary)]/25 border-[var(--accent-primary)]/60";
                } else if (day.completedCount >= 2) {
                  intensityClass =
                    "bg-[var(--accent-primary)]/15 border-[var(--accent-primary)]/40";
                } else if (day.completedCount === 1 || day.hasJournal) {
                  intensityClass =
                    "bg-[var(--surface-elevated)] border-[var(--border-default)]";
                }

                return (
                  <button
                    key={day.date}
                    disabled={!day.hasJournal}
                    onClick={() => handleDayClick(day)}
                    title={`${monthShort} ${dayNum} • ${day.completedCount} done${
                      day.hasJournal ? ` • Mood: ${dayMoodKey}` : ""
                    }`}
                    className={`group relative rounded-xl p-2 border flex flex-col items-center justify-between h-[64px] transition-all duration-200 ${intensityClass} ${
                      day.hasJournal
                        ? "cursor-pointer hover:scale-[1.04] hover:border-[var(--accent-primary)]"
                        : "cursor-default"
                    } ${!matchesMood ? "opacity-20 scale-[0.96]" : "opacity-100"}`}
                  >
                    <div className="w-full flex items-center justify-between text-[9px] font-mono text-[var(--text-muted)]">
                      <span>{dayNum}</span>
                      {day.completedCount > 0 && (
                        <span className="font-bold text-[var(--success, #22C55E)]">
                          ✓{day.completedCount}
                        </span>
                      )}
                    </div>

                    <div className="text-sm leading-none my-auto">
                      {day.hasJournal ? (
                        moodConfig.emoji
                      ) : (
                        <span className="w-1 h-1 rounded-full bg-[var(--border-strong)] block" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* RICH 7-DAY ALIGNMENT CARDS */
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
            {timeline.map((day) => {
              const dateObj = new Date(day.date + "T00:00:00");
              const dayName = dateObj.toLocaleDateString("en-US", {
                weekday: "short",
              });
              const dayNum = dateObj.toLocaleDateString("en-US", {
                day: "numeric",
              });

              const dayMoodKey = (day.mood || "neutral").toLowerCase();
              const moodConfig = MOOD_THEME_MAP[dayMoodKey] || {
                emoji: "📝",
                color:
                  "border-[var(--border-subtle)] bg-[var(--surface-secondary)] text-[var(--text-secondary)]",
              };

              const isActive = day.hasJournal || day.completedCount > 0;
              const matchesMood =
                !selectedMood ||
                (day.hasJournal && dayMoodKey === selectedMood);

              return (
                <button
                  key={day.date}
                  disabled={!day.hasJournal}
                  onClick={() => handleDayClick(day)}
                  className={`group rounded-xl p-3.5 border flex flex-col items-center justify-between min-h-[115px] transition-all duration-300 relative ${
                    isActive
                      ? "cursor-pointer active:scale-[0.97]"
                      : "cursor-default"
                  } ${
                    !matchesMood
                      ? "opacity-20 scale-[0.97]"
                      : isActive
                        ? "opacity-100"
                        : "opacity-45"
                  } ${
                    day.hasJournal
                      ? moodConfig.color
                      : "bg-[var(--surface-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-default)]"
                  }`}
                >
                  {day.hasJournal && (
                    <div className="absolute inset-0 rounded-xl bg-current opacity-0 group-hover:opacity-[0.05] transition-opacity pointer-events-none" />
                  )}

                  <div className="text-center">
                    <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-widest block font-medium">
                      {dayName}
                    </span>
                    <span className="text-sm font-bold tracking-tight text-[var(--text-primary)] block mt-0.5">
                      {dayNum}
                    </span>
                  </div>

                  <div className="my-2.5 text-xl filter drop-shadow-sm h-7 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-200">
                    {day.hasJournal ? (
                      moodConfig.emoji
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--border-strong)]" />
                    )}
                  </div>

                  <span
                    className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md tracking-wide transition-colors ${
                      day.completedCount > 0
                        ? "text-[var(--success, #22C55E)] bg-emerald-500/10 border border-emerald-500/30"
                        : "text-[var(--text-muted)] bg-[var(--surface-elevated)] border border-transparent"
                    }`}
                  >
                    {day.completedCount > 0
                      ? `✓ ${day.completedCount} DONE`
                      : "0 DONE"}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
