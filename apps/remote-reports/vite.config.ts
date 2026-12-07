import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

/**
 * Configuração do microfrontend de Relatórios.
 *
 * Pode ser executado independentemente ou consumido
 * pelo Host por meio do Module Federation.
 *
 * Suporta ambientes de desenvolvimento e produção.
 */
export default defineConfig(({ mode }) => {
  // Carrega as variáveis de ambiente do Vite.
  const env = loadEnv(mode, process.cwd(), "VITE_");

  // Endereço público do microfrontend.
  const remoteUrl = env.VITE_REMOTE_REPORTS_URL || "http://localhost:3003";

  return {
    /**
     * Define a URL base dos arquivos gerados.
     *
     * Em produção, os recursos devem ser carregados
     * a partir do endereço público do Remote.
     */
    base: mode === "production" ? `${remoteUrl}/` : "/",

    plugins: [
      react(),

      federation({
        // Identificador do microfrontend.
        name: "remote_reports",

        // Arquivo de entrada consumido pelo Host.
        filename: "remoteEntry.js",

        /**
         * Expõe o componente responsável pelas
         * rotas internas de Relatórios.
         */
        exposes: {
          "./ReportsRoutes": "./src/ReportsRoutes.tsx",
        },

        // Mantém a validação TypeScript pelo tsc -b.
        dts: false,

        /**
         * Compartilha dependências essenciais com o Host.
         *
         * Evita múltiplas instâncias do React e do Router
         * durante a integração dos microfrontends.
         */
        shared: {
          react: { singleton: true },
          "react-dom": { singleton: true },
          "react-router": { singleton: true },
          "react-router-dom": { singleton: true },
        },
      }),
    ],

    // Servidor de desenvolvimento independente.
    server: {
      port: 3003,
      strictPort: true,
      host: "0.0.0.0",
      origin: remoteUrl,
    },

    // Servidor para visualizar o build de produção.
    preview: {
      port: 3003,
      strictPort: true,
      host: "0.0.0.0",
    },

    // Configuração do build de produção.
    build: {
      target: "esnext",
    },
  };
});
