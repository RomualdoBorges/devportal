import "@testing-library/jest-dom/vitest";

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Logo } from "./Logo";

describe("Logo", () => {
  // Valida a apresentação padrão do logo.
  it("deve renderizar o nome DevPortal", () => {
    render(<Logo />);

    expect(screen.getByText("Dev")).toBeInTheDocument();
    expect(screen.getByText("Portal")).toBeInTheDocument();
  });

  // Valida o slogan da identidade visual.
  it("deve renderizar o slogan por padrão", () => {
    render(<Logo />);

    expect(
      screen.getByText("Gestão inteligente e integrada"),
    ).toBeInTheDocument();
  });

  // Valida a apresentação sem slogan.
  it("deve ocultar o slogan quando solicitado", () => {
    render(<Logo showSubtitle={false} />);

    expect(
      screen.queryByText("Gestão inteligente e integrada"),
    ).not.toBeInTheDocument();
  });

  // Valida a apresentação compacta.
  it("deve renderizar apenas o ícone no modo compacto", () => {
    render(<Logo compact />);

    expect(screen.getByRole("img", { name: "DevPortal" })).toBeInTheDocument();

    expect(screen.queryByText("Dev")).not.toBeInTheDocument();
    expect(screen.queryByText("Portal")).not.toBeInTheDocument();

    expect(
      screen.queryByText("Gestão inteligente e integrada"),
    ).not.toBeInTheDocument();
  });

  // Valida a apresentação para fundos escuros.
  it("deve renderizar o logo na variante escura", () => {
    render(<Logo variant="dark" />);

    expect(screen.getByText("Dev")).toHaveStyle({
      color: "rgb(255, 255, 255)",
    });
  });

  // Valida a personalização das dimensões.
  it("deve respeitar o tamanho informado", () => {
    render(<Logo compact size={64} />);

    expect(screen.getByRole("img", { name: "DevPortal" })).toHaveStyle({
      width: "64px",
      height: "64px",
    });
  });
});
