import DashboardRoutes from "./DashboardRoutes";
import StandaloneLayout from "./layouts/StandaloneLayout";

/**
 * Aplicação independente do Remote Dashboard.
 */
export default function App() {
  return (
    <StandaloneLayout>
      <DashboardRoutes />
    </StandaloneLayout>
  );
}
