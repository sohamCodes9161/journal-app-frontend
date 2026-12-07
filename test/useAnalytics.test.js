import { renderHook, waitFor, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useAnalytics } from "@/features/analytics/hooks/useAnalytics";
import * as analyticsApi from "@/features/analytics/api/analyticsApi";

describe("useAnalytics Hook", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("fetches analytics data on mount and refetches when range changes", async () => {
    const fetchSpy = vi
      .spyOn(analyticsApi, "fetchWorkspaceAnalytics")
      .mockResolvedValue({ summary: { completionRate: 50 } });

    const { result } = renderHook(() => useAnalytics("week"));

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(fetchSpy).toHaveBeenCalledWith("week");
    expect(result.current.data).toEqual({ summary: { completionRate: 50 } });

    act(() => {
      result.current.setRange("month");
    });

    await waitFor(() => expect(fetchSpy).toHaveBeenCalledWith("month"));
  });
});
