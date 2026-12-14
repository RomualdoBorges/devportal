import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

/**
 * Configuração do microfrontend de Usuários.
 *
 * Suporta execução independente e integração
 * com o Host através do Module Federation.
 */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");

  const remoteUrl = env.VITE_REMOTE_USERS_URL || "http://localhost:3001";

  return {
    // Endereço público dos recursos em produção.
    base: mode === "production" ? `${remoteUrl}/` : "/",

    // Configuração dos testes unitários.
    test: {
      environment: "jsdom",
      globals: false,
    },

    plugins: [
      react(),

      federation({
        name: "remote_users",

        filename: "remoteEntry.js",

        // Rotas disponibilizadas para o Host.
        exposes: {
          "./UsersRoutes": "./src/UsersRoutes.tsx",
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
      port: 3001,
      strictPort: true,
      host: "0.0.0.0",
      origin: remoteUrl,
    },

    preview: {
      port: 3001,
      strictPort: true,
      host: "0.0.0.0",
    },

    build: {
      target: "esnext",
    },
  };
});
