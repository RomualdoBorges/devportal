import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

/**
 * Configuração do Host do DevPortal.
 *
 * Permite configurar os endereços dos microfrontends
 * conforme o ambiente de desenvolvimento ou produção.
 */
export default defineConfig(({ mode }) => {
  // Carrega as variáveis de ambiente do Vite.
  const env = loadEnv(mode, process.cwd(), "VITE_");

  // Endereços dos microfrontends com valores padrão locais.
  const usersUrl = env.VITE_REMOTE_USERS_URL || "http://localhost:3001";

  const dashboardUrl = env.VITE_REMOTE_DASHBOARD_URL || "http://localhost:3002";

  const reportsUrl = env.VITE_REMOTE_REPORTS_URL || "http://localhost:3003";

  return {
    plugins: [
      react(),

      federation({
        name: "devportal_host",

        /**
         * Registro dos microfrontends independentes.
         *
         * As URLs podem ser configuradas durante
         * o build de cada ambiente.
         */
        remotes: {
          remote_users: {
            type: "module",
            name: "remote_users",
            entry: `${usersUrl}/remoteEntry.js`,
          },

          remote_dashboard: {
            type: "module",
            name: "remote_dashboard",
            entry: `${dashboardUrl}/remoteEntry.js`,
          },

          remote_reports: {
            type: "module",
            name: "remote_reports",
            entry: `${reportsUrl}/remoteEntry.js`,
          },
        },

        /**
         * Compartilha as dependências essenciais
         * entre o Host e os Remotes.
         */
        shared: {
          react: { singleton: true },
          "react-dom": { singleton: true },
          "react-router": { singleton: true },
          "react-router-dom": { singleton: true },
        },

        // Tipos federados declarados manualmente.
        dts: false,
      }),
    ],

    server: {
      port: 3000,
      strictPort: true,
      host: "0.0.0.0",
    },

    preview: {
      port: 3000,
      strictPort: true,
      host: "0.0.0.0",
    },

    build: {
      target: "esnext",
    },
  };
});
