import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { DevPortalThemeProvider } from "@devportal/ui";

import App from "./App";
import "./index.css";

/**
 * Ponto de entrada do Host.
 *
 * O DevPortalThemeProvider disponibiliza o tema
 * compartilhado do Design System.
 *
 * O BrowserRouter controla a navegação principal
 * e fornece o contexto de roteamento aos microfrontends.
 */
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <DevPortalThemeProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </DevPortalThemeProvider>
  </React.StrictMode>,
);
