import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import TodoCard from "@/features/todos/components/TodoCard";

describe("TodoCard", () => {
  it("renders todo title, description, and detail route link", () => {
    const todo = {
      _id: "todo-123",
      title: "Finalize CI pipeline",
      description: "Configure Vitest and GitHub Actions for frontend",
    };

    render(
      <MemoryRouter>
        <TodoCard todo={todo} />
      </MemoryRouter>,
    );

    expect(screen.getByText("Finalize CI pipeline")).toBeInTheDocument();
    expect(
      screen.getByText("Configure Vitest and GitHub Actions for frontend"),
    ).toBeInTheDocument();

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/app/todos/todo-123");
  });

  it("omits description paragraph when description is absent", () => {
    const todo = {
      _id: "todo-456",
      title: "Quick task without details",
    };

    render(
      <MemoryRouter>
        <TodoCard todo={todo} />
      </MemoryRouter>,
    );

    expect(screen.getByText("Quick task without details")).toBeInTheDocument();
    expect(screen.queryByText(/configure/i)).not.toBeInTheDocument();
  });
});
