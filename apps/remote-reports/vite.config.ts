import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

/**
 * Configuração do microfrontend de Relatórios.
 *
 * Pode funcionar independentemente na porta 3003
 * ou ser carregado pelo Host via Module Federation.
 */
export default defineConfig({
  plugins: [
    react(),

    federation({
      name: "remote_reports",
      filename: "remoteEntry.js",

      /**
       * Expõe as rotas internas para o Host.
       */
      exposes: {
        "./ReportsRoutes": "./src/ReportsRoutes.tsx",
      },

      dts: false,

      /**
       * Compartilha dependências para evitar
       * múltiplas instâncias do React e do Router.
       */
      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
        "react-router": { singleton: true },
        "react-router-dom": { singleton: true },
      },
    }),
  ],

  server: {
    port: 3003,
    strictPort: true,
    host: "0.0.0.0",
    origin: "http://localhost:3003",
  },

  preview: {
    port: 3003,
    strictPort: true,
    host: "0.0.0.0",
  },

  build: {
    target: "esnext",
  },
});
