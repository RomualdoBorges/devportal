/// <reference path="./fontsource.d.ts" />

import type { ReactNode } from "react";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import { devPortalTheme } from "./theme";

// Carrega localmente os pesos utilizados da fonte Roboto.
import "@fontsource/roboto/latin-300.css";
import "@fontsource/roboto/latin-400.css";
import "@fontsource/roboto/latin-500.css";
import "@fontsource/roboto/latin-600.css";
import "@fontsource/roboto/latin-700.css";

/**
 * Propriedades do provedor de tema.
 */
export interface DevPortalThemeProviderProps {
  children: ReactNode;
}

/**
 * Provedor global da identidade visual do DevPortal.
 *
 * Responsabilidades:
 *
 * - Disponibilizar o tema compartilhado do Material UI.
 * - Aplicar a tipografia padrão.
 * - Normalizar os estilos globais do navegador.
 * - Garantir consistência visual entre as aplicações.
 *
 * Pode ser utilizado pelo Host e pelos Remotes
 * quando executados de forma independente.
 */
export function DevPortalThemeProvider({
  children,
}: DevPortalThemeProviderProps) {
  return (
    <ThemeProvider theme={devPortalTheme}>
      <CssBaseline />

      {children}
    </ThemeProvider>
  );
}
