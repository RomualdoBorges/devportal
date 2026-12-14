import "@testing-library/jest-dom/vitest";

import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";

import { afterEach, describe, expect, it, vi } from "vitest";

import UserRegistrationSnackbar from "./UserRegistrationSnackbar";

describe("UserRegistrationSnackbar", () => {
  /**
   * Remove os componentes renderizados e restaura
   * os temporizadores após cada teste.
   *
   * Garante o isolamento entre os cenários.
   */
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("deve exibir a notificação quando aberta", () => {
    render(
      <UserRegistrationSnackbar
        open={true}
        userName="João Oliveira"
        onClose={vi.fn()}
      />,
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();

    expect(
      screen.getByText("Usuário cadastrado com sucesso!"),
    ).toBeInTheDocument();
  });

  it("deve exibir o nome do usuário cadastrado", () => {
    render(
      <UserRegistrationSnackbar
        open={true}
        userName="Maria Santos"
        onClose={vi.fn()}
      />,
    );

    expect(
      screen.getByText("Maria Santos foi adicionado à plataforma."),
    ).toBeInTheDocument();
  });

  it("não deve exibir a notificação quando fechada", () => {
    render(
      <UserRegistrationSnackbar
        open={false}
        userName="João Oliveira"
        onClose={vi.fn()}
      />,
    );

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("deve solicitar o fechamento manual da notificação", () => {
    const onClose = vi.fn();

    render(
      <UserRegistrationSnackbar
        open={true}
        userName="João Oliveira"
        onClose={onClose}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Fechar notificação",
      }),
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("deve solicitar o fechamento após seis segundos", () => {
    // Simula a passagem do tempo.
    vi.useFakeTimers();

    const onClose = vi.fn();

    render(
      <UserRegistrationSnackbar
        open={true}
        userName="João Oliveira"
        onClose={onClose}
      />,
    );

    act(() => {
      vi.advanceTimersByTime(5999);
    });

    expect(onClose).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("não deve solicitar o fechamento ao clicar fora", () => {
    vi.useFakeTimers();

    const onClose = vi.fn();

    render(
      <div>
        <button type="button">Área externa</button>

        <UserRegistrationSnackbar
          open={true}
          userName="João Oliveira"
          onClose={onClose}
        />
      </div>,
    );

    // Aguarda a ativação do ClickAwayListener do MUI.
    act(() => {
      vi.advanceTimersByTime(1);
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Área externa",
      }),
    );

    expect(onClose).not.toHaveBeenCalled();
  });

  it("deve solicitar o fechamento ao pressionar Escape", () => {
    const onClose = vi.fn();

    render(
      <UserRegistrationSnackbar
        open={true}
        userName="João Oliveira"
        onClose={onClose}
      />,
    );

    fireEvent.keyDown(document, {
      key: "Escape",
    });

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
