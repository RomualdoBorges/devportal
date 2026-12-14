import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

/**
 * Configuração do microfrontend de Dashboard.
 *
 * Suporta execução independente e integração
 * com o Host através do Module Federation.
 */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");

  const remoteUrl = env.VITE_REMOTE_DASHBOARD_URL || "http://localhost:3002";

  return {
    // Endereço público dos recursos em produção.
    base: mode === "production" ? `${remoteUrl}/` : "/",

    plugins: [
      react(),

      federation({
        name: "remote_dashboard",

        filename: "remoteEntry.js",

        // Rotas disponibilizadas para o Host.
        exposes: {
          "./DashboardRoutes": "./src/DashboardRoutes.tsx",
        },

        dts: false,

        // Dependências compartilhadas em runtime.
        shared: {
          react: { singleton: true },
          "react-dom": { singleton: true },
          "react-router": { singleton: true },
          "react-router-dom": { singleton: true },

          // Material UI.
          "@mui/material": { singleton: true },
          "@mui/system": { singleton: true },

          // Motor de estilização.
          "@emotion/react": { singleton: true },
          "@emotion/styled": { singleton: true },
        },
      }),
    ],

    server: {
      port: 3002,
      strictPort: true,
      host: "0.0.0.0",
      origin: remoteUrl,
    },

    preview: {
      port: 3002,
      strictPort: true,
      host: "0.0.0.0",
    },

    build: {
      target: "esnext",
    },
  };
});
