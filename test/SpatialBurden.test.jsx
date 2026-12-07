import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { SpatialBurden } from "@/features/analytics/components/SpatialBurden";

describe("SpatialBurden", () => {
  it("renders total active count and distribution buckets", () => {
    render(<SpatialBurden distribution={{ today: 3, week: 5, later: 2 }} />);

    expect(screen.getByText("Cognitive Overhead")).toBeInTheDocument();
    expect(screen.getByText("10 Active")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("handles empty distribution gracefully", () => {
    render(<SpatialBurden distribution={{}} />);
    expect(screen.getByText("0 Active")).toBeInTheDocument();
  });
});
