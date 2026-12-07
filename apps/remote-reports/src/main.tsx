import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

/**
 * Ponto de entrada da aplicação independente.
 *
 * O basename permite acessar o microfrontend
 * diretamente em localhost:3003/relatorios.
 *
 * Quando consumido pelo Host, o BrowserRouter
 * já é fornecido pela aplicação principal.
 */
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename="/relatorios">
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
