import "@testing-library/jest-dom/vitest";

import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

import UserAvatar from "./UserAvatar";

afterEach(() => {
  cleanup();
});

describe("UserAvatar", () => {
  it("deve exibir as iniciais do nome e sobrenome", () => {
    render(<UserAvatar name="Ana Silva" />);

    expect(screen.getByText("AS")).toBeInTheDocument();
  });

  it("deve utilizar o primeiro e o último nome", () => {
    render(<UserAvatar name="João Pedro Oliveira" />);

    expect(screen.getByText("JO")).toBeInTheDocument();
  });

  it("deve exibir duas letras quando houver apenas um nome", () => {
    render(<UserAvatar name="Roberto" />);

    expect(screen.getByText("RO")).toBeInTheDocument();
  });

  it("deve tratar nomes vazios", () => {
    render(<UserAvatar name="" />);

    expect(screen.getByText("?")).toBeInTheDocument();
  });

  it("deve respeitar o tamanho personalizado", () => {
    render(<UserAvatar name="Ana Silva" size={64} />);

    expect(screen.getByText("AS")).toHaveStyle({
      width: "64px",
      height: "64px",
    });
  });

  it("deve ignorar espaços adicionais no nome", () => {
    render(<UserAvatar name="  Ana   Silva  " />);

    expect(screen.getByText("AS")).toBeInTheDocument();
  });
});
