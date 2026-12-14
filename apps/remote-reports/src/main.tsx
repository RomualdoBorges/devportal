import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { DevPortalThemeProvider } from "@devportal/ui";

import App from "./App";
import "./index.css";

/**
 * Configuração exclusiva da execução independente.
 * Quando integrado, o Remote Reports utiliza o
 * tema e o roteador disponibilizados pelo Host.
 */
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <DevPortalThemeProvider>
      <BrowserRouter basename="/relatorios">
        <App />
      </BrowserRouter>
    </DevPortalThemeProvider>
  </React.StrictMode>,
);
