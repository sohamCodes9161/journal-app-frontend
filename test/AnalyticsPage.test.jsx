import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { AnalyticsPage } from "@/features/analytics/pages/AnalyticsPage";
import * as useAnalyticsHook from "@/features/analytics/hooks/useAnalytics";

const mockData = {
  summary: {
    northStarSuccessRate: 80,
    avgTaskLifespanDays: 1.5,
    completionRate: 75,
  },
  mindset: {
    dominantMood: "happy",
    journalCount: 4,
  },
  spatialDistribution: { today: 2, week: 3, later: 1 },
  timeline: [
    {
      date: "2026-12-07",
      hasJournal: true,
      mood: "happy",
      completedCount: 3,
    },
  ],
};

describe("AnalyticsPage", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders loading state while fetching data", () => {
    vi.spyOn(useAnalyticsHook, "useAnalytics").mockReturnValue({
      range: "week",
      setRange: vi.fn(),
      data: null,
      isLoading: true,
      error: null,
    });

    render(
      <MemoryRouter>
        <AnalyticsPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(/synthesizing performance models/i),
    ).toBeInTheDocument();
  });

  it("renders metrics and switches range when 30 Days is clicked", () => {
    const setRangeMock = vi.fn();

    vi.spyOn(useAnalyticsHook, "useAnalytics").mockReturnValue({
      range: "week",
      setRange: setRangeMock,
      data: mockData,
      isLoading: false,
      error: null,
    });

    render(
      <MemoryRouter>
        <AnalyticsPage />
      </MemoryRouter>,
    );

    expect(screen.getByText("Workspace Insights")).toBeInTheDocument();
    expect(screen.getByText("80%")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /30 days/i }));
    expect(setRangeMock).toHaveBeenCalledWith("month");
  });
});
