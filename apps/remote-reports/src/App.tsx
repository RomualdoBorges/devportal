import ReportsRoutes from "./ReportsRoutes";

/**
 * Aplicação independente do Remote Reports.
 *
 * Este componente é utilizado quando o
 * microfrontend é acessado diretamente
 * pela porta 3003.
 *
 * Quando carregado pelo Host, somente
 * ReportsRoutes é utilizado.
 */
export default function App() {
  return (
    <main
      style={{
        padding: "32px",
        fontFamily: "Arial, sans-serif",
      }}>
      <header>
        <h1>DevPortal — Remote Reports</h1>
        <p>Microfrontend de relatórios e exportação de dados</p>
      </header>

      <hr />

      <ReportsRoutes />
    </main>
  );
}
