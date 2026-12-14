import { Route, Routes } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";

/**
 * Rotas internas disponibilizadas ao Host
 * através do Module Federation.
 */
export default function DashboardRoutes() {
  return (
    <Routes>
      <Route index element={<DashboardPage />} />
    </Routes>
  );
}
