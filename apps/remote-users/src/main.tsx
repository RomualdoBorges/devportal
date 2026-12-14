import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { DevPortalThemeProvider } from "@devportal/ui";

import App from "./App";
import "./index.css";

/**
 * Ponto de entrada do Remote Users.
 *
 * O tema e o BrowserRouter são criados somente
 * durante a execução independente do microfrontend.
 *
 * Quando integrado ao Host, apenas UsersRoutes
 * é importado, utilizando o tema e o roteador
 * disponibilizados pelo Host.
 */
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <DevPortalThemeProvider>
      <BrowserRouter basename="/usuarios">
        <App />
      </BrowserRouter>
    </DevPortalThemeProvider>
  </React.StrictMode>,
);
