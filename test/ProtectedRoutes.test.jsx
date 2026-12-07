import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ProtectedRoutes from "@/routes/ProtectedRoutes";
import * as useAuthModule from "@/features/auth/hooks/useAuth";

describe("ProtectedRoutes", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders FullscreenLoader while auth state is loading", () => {
    vi.spyOn(useAuthModule, "default").mockReturnValue({
      isAuthenticated: false,
      isLoading: true,
    });

    render(
      <MemoryRouter initialEntries={["/app/analytics"]}>
        <Routes>
          <Route element={<ProtectedRoutes />}>
            <Route
              path="/app/analytics"
              element={<div>Secret Analytics</div>}
            />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.queryByText("Secret Analytics")).not.toBeInTheDocument();
  });

  it("redirects unauthenticated users to /auth/login", () => {
    vi.spyOn(useAuthModule, "default").mockReturnValue({
      isAuthenticated: false,
      isLoading: false,
    });

    render(
      <MemoryRouter initialEntries={["/app/analytics"]}>
        <Routes>
          <Route path="/auth/login" element={<div>Login Page</div>} />
          <Route element={<ProtectedRoutes />}>
            <Route
              path="/app/analytics"
              element={<div>Secret Analytics</div>}
            />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Login Page")).toBeInTheDocument();
    expect(screen.queryByText("Secret Analytics")).not.toBeInTheDocument();
  });

  it("renders protected child route when user is authenticated", () => {
    vi.spyOn(useAuthModule, "default").mockReturnValue({
      isAuthenticated: true,
      isLoading: false,
    });

    render(
      <MemoryRouter initialEntries={["/app/analytics"]}>
        <Routes>
          <Route path="/auth/login" element={<div>Login Page</div>} />
          <Route element={<ProtectedRoutes />}>
            <Route
              path="/app/analytics"
              element={<div>Secret Analytics</div>}
            />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText("Secret Analytics")).toBeInTheDocument();
  });
});
