import { useMemo } from "react";

import { Alert, Box, Typography } from "@mui/material";

import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import PersonOffRoundedIcon from "@mui/icons-material/PersonOffRounded";
import ShowChartRoundedIcon from "@mui/icons-material/ShowChartRounded";

import { DashboardBanner } from "../components/DashboardBanner";
import { DashboardStatCard } from "../components/DashboardStatCard";
import { UsersDistribution } from "../components/UsersDistribution";
import { UsersComparison } from "../components/UsersComparison";
import { mockUsers } from "../mocks/users";

/**
 * Página principal de indicadores do DevPortal.
 */
export default function DashboardPage() {
  const metrics = useMemo(() => {
    const total = mockUsers.length;

    const active = mockUsers.filter((user) => user.active).length;

    const inactive = total - active;

    const activityRate = total > 0 ? (active / total) * 100 : 0;

    return {
      total,
      active,
      inactive,
      activityRate,
    };
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: { xs: 3, md: 4 },
        width: "100%",
        maxWidth: 1600,
        mx: "auto",
        minWidth: 0,
      }}>
      <Box>
        <Typography variant="h4" component="h1">
          Dashboard
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Visão geral dos indicadores do DevPortal.
        </Typography>
      </Box>

      <DashboardBanner />

      {/* Indicadores principais */}
      <Box
        component="section"
        aria-label="Indicadores de usuários"
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2.5,
        }}>
        <DashboardStatCard
          title="Total de usuários"
          value={metrics.total}
          description="Usuários cadastrados"
          icon={<PeopleAltRoundedIcon />}
          color="#2563EB"
          backgroundColor="#DBEAFE"
        />

        <DashboardStatCard
          title="Usuários ativos"
          value={metrics.active}
          description="Cadastros ativos"
          icon={<PersonRoundedIcon />}
          color="#059669"
          backgroundColor="#D1FAE5"
        />

        <DashboardStatCard
          title="Usuários inativos"
          value={metrics.inactive}
          description="Cadastros inativos"
          icon={<PersonOffRoundedIcon />}
          color="#DC2626"
          backgroundColor="#FEE2E2"
        />

        <DashboardStatCard
          title="Taxa de atividade"
          value={`${metrics.activityRate.toFixed(2)}%`}
          description="Proporção de usuários ativos"
          icon={<ShowChartRoundedIcon />}
          color="#7C3AED"
          backgroundColor="#EDE9FE"
        />
      </Box>

      {/* Gráficos de distribuição e comparação */}
      <Box
        component="section"
        aria-label="Gráficos de usuários"
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            lg: "repeat(2, minmax(0, 1fr))",
          },
          gap: 3,
        }}>
        <UsersDistribution
          active={metrics.active}
          inactive={metrics.inactive}
        />

        <UsersComparison active={metrics.active} inactive={metrics.inactive} />
      </Box>

      <Alert severity="info">
        Os indicadores apresentados utilizam dados simulados para demonstração
        das funcionalidades do DevPortal.
      </Alert>
    </Box>
  );
}
