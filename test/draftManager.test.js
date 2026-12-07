import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  getDraft,
  updateDraft,
  deleteDraft,
  listDrafts,
} from "@/features/journal/draftStorage/draftManager";
import * as storage from "@/features/journal/draftStorage/storage";

describe("draftManager", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("retrieves a draft by id", () => {
    const mockDraft = { title: "Unsaved entry", content: "Hello" };
    const loadSpy = vi.spyOn(storage, "loadDraft").mockReturnValue(mockDraft);

    expect(getDraft("draft-1")).toEqual(mockDraft);
    expect(loadSpy).toHaveBeenCalledWith("draft-1");
  });

  it("saves updates to a draft", () => {
    const saveSpy = vi.spyOn(storage, "saveDraft").mockImplementation(() => {});
    const payload = { title: "Updated", mood: "grateful" };

    updateDraft("draft-1", payload);
    expect(saveSpy).toHaveBeenCalledWith("draft-1", payload);
  });

  it("deletes a draft by id", () => {
    const clearSpy = vi
      .spyOn(storage, "clearDraft")
      .mockImplementation(() => {});

    deleteDraft("draft-1");
    expect(clearSpy).toHaveBeenCalledWith("draft-1");
  });

  it("lists drafts sorted by updatedAt descending and hydrates content", () => {
    vi.spyOn(storage, "getDraftRegistry").mockReturnValue([
      { id: "old-draft", updatedAt: 1000 },
      { id: "new-draft", updatedAt: 3000 },
      { id: "mid-draft", updatedAt: 2000 },
    ]);

    vi.spyOn(storage, "loadDraft").mockImplementation((id) => ({
      title: `Title for ${id}`,
    }));

    const result = listDrafts();

    expect(result.map((d) => d.id)).toEqual([
      "new-draft",
      "mid-draft",
      "old-draft",
    ]);
    expect(result[0].draft).toEqual({ title: "Title for new-draft" });
  });
});
