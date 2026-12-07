import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

/**
 * Configuração do microfrontend de Usuários.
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
  const remoteUrl = env.VITE_REMOTE_USERS_URL || "http://localhost:3001";

  return {
    /**
     * Define a URL base dos arquivos gerados.
     *
     * Em produção, os recursos devem ser carregados
     * a partir do endereço público do Remote.
     */
    base: mode === "production" ? `${remoteUrl}/` : "/",

    test: {
      // Simula o DOM do navegador para testar componentes React.
      environment: "jsdom",

      // Disponibiliza as funções do Vitest por importação.
      globals: false,
    },

    plugins: [
      react(),

      federation({
        // Identificador do microfrontend.
        name: "remote_users",

        // Arquivo de entrada consumido pelo Host.
        filename: "remoteEntry.js",

        /**
         * Expõe o componente responsável pelas rotas internas.
         *
         * O Host conhece apenas o ponto de entrada,
         * mantendo as páginas internas desacopladas.
         */
        exposes: {
          "./UsersRoutes": "./src/UsersRoutes.tsx",
        },

        /**
         * Desabilita a geração automática de declarações
         * TypeScript federadas.
         *
         * A validação dos tipos continua sendo
         * executada pelo comando tsc -b.
         */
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
      port: 3001,
      strictPort: true,
      host: "0.0.0.0",
      origin: remoteUrl,
    },

    // Servidor para visualizar o build de produção.
    preview: {
      port: 3001,
      strictPort: true,
      host: "0.0.0.0",
    },

    // Configuração do build de produção.
    build: {
      target: "esnext",
    },
  };
});
