import "@testing-library/jest-dom/vitest";

import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

import UserStatusChip from "./UserStatusChip";

afterEach(() => {
  cleanup();
});

describe("UserStatusChip", () => {
  it("deve exibir o status ativo em português", () => {
    render(<UserStatusChip status="active" />);

    expect(screen.getByText("Ativo")).toBeInTheDocument();
  });

  it("deve exibir o status inativo em português", () => {
    render(<UserStatusChip status="inactive" />);

    expect(screen.getByText("Inativo")).toBeInTheDocument();
  });

  it("deve atualizar o texto quando o status for alterado", () => {
    const { rerender } = render(<UserStatusChip status="active" />);

    rerender(<UserStatusChip status="inactive" />);

    expect(screen.getByText("Inativo")).toBeInTheDocument();

    expect(screen.queryByText("Ativo")).not.toBeInTheDocument();
  });
});
