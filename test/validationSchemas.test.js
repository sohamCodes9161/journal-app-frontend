import { describe, it, expect } from "vitest";
import { loginSchema } from "@/features/auth/validation/loginSchema";
import { registerSchema } from "@/features/auth/validation/registerSchema";
import { todoSchema } from "@/features/todos/validation/todoSchema";
import { createJournalSchema } from "@/features/journal/validation/createJournalSchema";

describe("Auth Validation Schemas", () => {
  describe("loginSchema", () => {
    it("accepts valid email and password", () => {
      const result = loginSchema.safeParse({
        email: "soham@example.com",
        password: "secretPassword",
      });
      expect(result.success).toBe(true);
    });

    it("rejects invalid email format", () => {
      const result = loginSchema.safeParse({
        email: "not-an-email",
        password: "secretPassword",
      });
      expect(result.success).toBe(false);
      expect(result.error.issues[0].message).toBe("Enter a valid email");
    });

    it("rejects passwords shorter than 6 characters", () => {
      const result = loginSchema.safeParse({
        email: "soham@example.com",
        password: "12345",
      });
      expect(result.success).toBe(false);
      expect(result.error.issues[0].message).toBe("Password is too short");
    });
  });

  describe("registerSchema", () => {
    it("accepts valid registration payload", () => {
      const result = registerSchema.safeParse({
        name: "Soham",
        email: "soham@example.com",
        password: "password123",
      });
      expect(result.success).toBe(true);
    });

    it("rejects names shorter than 2 characters", () => {
      const result = registerSchema.safeParse({
        name: "S",
        email: "soham@example.com",
        password: "password123",
      });
      expect(result.success).toBe(false);
      expect(result.error.issues[0].message).toBe("Name is too short");
    });

    it("rejects short passwords with registration message", () => {
      const result = registerSchema.safeParse({
        name: "Soham",
        email: "soham@example.com",
        password: "abc",
      });
      expect(result.success).toBe(false);
      expect(result.error.issues[0].message).toBe(
        "Password must be at least 6 characters",
      );
    });
  });
});

describe("Todo Validation Schema", () => {
  it("accepts valid todo with allowed horizonType", () => {
    ["today", "week", "later"].forEach((horizon) => {
      const result = todoSchema.safeParse({
        title: "Ship analytics dashboard",
        horizonType: horizon,
      });
      expect(result.success).toBe(true);
    });
  });

  it("rejects empty title", () => {
    const result = todoSchema.safeParse({
      title: "",
      horizonType: "today",
    });
    expect(result.success).toBe(false);
    expect(result.error.issues[0].message).toBe("What is your intention?");
  });

  it("rejects titles longer than 255 characters", () => {
    const result = todoSchema.safeParse({
      title: "a".repeat(256),
      horizonType: "week",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid horizonType", () => {
    const result = todoSchema.safeParse({
      title: "Valid task",
      horizonType: "next-year",
    });
    expect(result.success).toBe(false);
  });
});

describe("Journal Validation Schema", () => {
  it("accepts complete journal metadata", () => {
    const result = createJournalSchema.safeParse({
      title: "Deep Work Reflection",
      mood: "reflective",
      category: "work",
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing title", () => {
    const result = createJournalSchema.safeParse({
      title: "",
      mood: "happy",
      category: "personal",
    });
    expect(result.success).toBe(false);
    expect(result.error.issues[0].message).toBe("Title is required");
  });

  it("rejects missing mood", () => {
    const result = createJournalSchema.safeParse({
      title: "Morning Thoughts",
      mood: "",
      category: "personal",
    });
    expect(result.success).toBe(false);
    expect(result.error.issues[0].message).toBe("Mood is required");
  });

  it("rejects missing category", () => {
    const result = createJournalSchema.safeParse({
      title: "Morning Thoughts",
      mood: "happy",
      category: "",
    });
    expect(result.success).toBe(false);
    expect(result.error.issues[0].message).toBe("Category is required");
  });
});
