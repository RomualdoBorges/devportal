import { Route, Routes } from "react-router-dom";
import ReportsPage from "./pages/ReportsPage";

/**
 * Rotas internas disponibilizadas ao Host
 * através do Module Federation.
 */
export default function ReportsRoutes() {
  return (
    <Routes>
      <Route index element={<ReportsPage />} />
    </Routes>
  );
}
