import ReportsRoutes from "./ReportsRoutes";
import StandaloneLayout from "./layouts/StandaloneLayout";

/**
 * Aplicação independente do Remote Reports.
 */
export default function App() {
  return (
    <StandaloneLayout>
      <ReportsRoutes />
    </StandaloneLayout>
  );
}
