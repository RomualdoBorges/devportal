import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import PageLoader from "./components/PageLoader";
import HomePage from "./pages/HomePage";

/**
 * Carregamento dinâmico dos microfrontends
 * através do Module Federation.
 */
const UsersRoutes = lazy(() => import("remote_users/UsersRoutes"));

const DashboardRoutes = lazy(() => import("remote_dashboard/DashboardRoutes"));

const ReportsRoutes = lazy(() => import("remote_reports/ReportsRoutes"));

/**
 * Aplicação principal do DevPortal.
 *
 * O Host é responsável pelo layout compartilhado,
 * pelo roteamento principal e pelo carregamento
 * dinâmico dos microfrontends.
 */
export default function App() {
  return (
    <MainLayout>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/usuarios/*" element={<UsersRoutes />} />

          <Route path="/dashboard/*" element={<DashboardRoutes />} />

          <Route path="/relatorios/*" element={<ReportsRoutes />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
}
