
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

/**
 * Configuração dos testes do Remote Reports.
 *
 * O Vitest utiliza jsdom para simular o
 * ambiente do navegador durante os testes.
 *
 * Mantemos esta configuração separada
 * do Vite e do Module Federation.
 */
export default defineConfig({
  plugins: [react()],

  test: {
    environment: "jsdom",
    globals: false,
    setupFiles: ["./src/test/setup.ts"],
  },
});
