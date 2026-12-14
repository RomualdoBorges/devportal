/**
 * Declaração de módulos SVG.
 *
 * Permite importar arquivos SVG como URLs
 * processadas pelo Vite.
 */
declare module "*.svg" {
  const src: string;
  export default src;
}
