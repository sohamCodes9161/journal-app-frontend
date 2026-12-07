import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect, vi } from "vitest";
import JournalCard from "@/features/journal/components/JournalCard";
import DraftRecoveryBanner from "@/features/journal/components/DraftRecoveryBanner";

describe("JournalCard", () => {
  const baseJournal = {
    id: "j-99",
    title: "Evening Reflection",
    mood: "grateful",
    createdAt: "2026-12-07T10:00:00.000Z",
    content: {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [{ type: "text", text: "Today was productive and calm." }],
        },
      ],
    },
    tags: ["focus", "growth"],
  };

  it("renders title, mood badge, preview text, tags, and detail link", () => {
    render(
      <MemoryRouter>
        <JournalCard journal={baseJournal} />
      </MemoryRouter>,
    );

    expect(screen.getByText("Evening Reflection")).toBeInTheDocument();
    expect(screen.getByText("🙏")).toBeInTheDocument();
    expect(screen.getByText("grateful")).toBeInTheDocument();
    expect(
      screen.getByText("Today was productive and calm."),
    ).toBeInTheDocument();
    expect(screen.getByText("#focus")).toBeInTheDocument();
    expect(screen.getByText("#growth")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/app/journals/j-99",
    );
  });

  it("falls back to 'Untitled Entry' and neutral mood when missing", () => {
    render(
      <MemoryRouter>
        <JournalCard
          journal={{
            id: "j-100",
            createdAt: "2026-12-07T10:00:00.000Z",
            content: null,
          }}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText("Untitled Entry")).toBeInTheDocument();
    expect(screen.getByText("😐")).toBeInTheDocument();
    expect(screen.getByText("Empty entry thoughts...")).toBeInTheDocument();
  });

  it("truncates preview text longer than 180 characters", () => {
    const longText = "A".repeat(210);
    render(
      <MemoryRouter>
        <JournalCard
          journal={{
            ...baseJournal,
            content: {
              type: "doc",
              content: [
                {
                  type: "paragraph",
                  content: [{ type: "text", text: longText }],
                },
              ],
            },
          }}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText(`${"A".repeat(180)}...`)).toBeInTheDocument();
  });
});

describe("DraftRecoveryBanner", () => {
  it("renders saved prompt and triggers onResume and onDiscard callbacks", () => {
    const onResume = vi.fn();
    const onDiscard = vi.fn();

    render(
      <DraftRecoveryBanner
        updatedAt={1733565600000}
        onResume={onResume}
        onDiscard={onDiscard}
      />,
    );

    expect(
      screen.getByText("Resume your unfinished journal?"),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /discard/i }));
    expect(onDiscard).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: /resume/i }));
    expect(onResume).toHaveBeenCalledTimes(1);
  });
});
