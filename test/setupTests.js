import "@testing-library/jest-dom";
import React from "react";
import { vi } from "vitest";

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.ResizeObserver = ResizeObserverMock;

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Use React.createElement so Vite 8 Oxc parses .js without JSX transform errors
vi.mock("recharts", async () => {
  const actual = await vi.importActual("recharts");
  return {
    ...actual,
    ResponsiveContainer: ({ children }) =>
      React.createElement(
        "div",
        { style: { width: 500, height: 300 } },
        React.isValidElement(children)
          ? React.cloneElement(children, { width: 500, height: 300 })
          : children,
      ),
  };
});
