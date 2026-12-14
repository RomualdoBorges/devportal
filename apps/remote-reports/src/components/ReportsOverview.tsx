import { useMemo, type ReactNode } from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";

import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import PersonOffRoundedIcon from "@mui/icons-material/PersonOffRounded";

import type { UserReport } from "../data/reports";

interface ReportsOverviewProps {
  reports: UserReport[];
}

interface ReportStatCardProps {
  title: string;
  value: number;
  description: string;
  icon: ReactNode;
  color: string;
  backgroundColor: string;
}

/**
 * Card reutilizável para os indicadores do relatório.
 */
function ReportStatCard({
  title,
  value,
  description,
  icon,
  color,
  backgroundColor,
}: ReportStatCardProps) {
  return (
    <Card
      component="article"
      aria-label={title}
      variant="outlined"
      sx={{ height: "100%", minWidth: 0 }}>
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 2,
            bgcolor: backgroundColor,
            color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
          }}>
          {icon}
        </Box>

        <Typography
          variant="body2"
          component="h2"
          color="text.secondary"
          sx={{ fontWeight: 500 }}>
          {title}
        </Typography>

        <Typography variant="h4" component="p" sx={{ fontWeight: 700, my: 1 }}>
          {value.toLocaleString("pt-BR")}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}

/**
 * Calcula os indicadores considerando os registros filtrados.
 */
export function ReportsOverview({ reports }: ReportsOverviewProps) {
  const metrics = useMemo(() => {
    const total = reports.length;

    const active = reports.filter((report) => report.status === "Ativo").length;

    return {
      total,
      active,
      inactive: total - active,
    };
  }, [reports]);

  return (
    <Box
      component="section"
      aria-label="Indicadores dos relatórios"
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(3, minmax(0, 1fr))",
        },
        gap: 2.5,
      }}>
      <ReportStatCard
        title="Total de registros"
        value={metrics.total}
        description="Registros encontrados"
        icon={<PeopleAltRoundedIcon />}
        color="#2563EB"
        backgroundColor="#DBEAFE"
      />

      <ReportStatCard
        title="Usuários ativos"
        value={metrics.active}
        description="Ativos no resultado"
        icon={<PersonRoundedIcon />}
        color="#059669"
        backgroundColor="#D1FAE5"
      />

      <ReportStatCard
        title="Usuários inativos"
        value={metrics.inactive}
        description="Inativos no resultado"
        icon={<PersonOffRoundedIcon />}
        color="#DC2626"
        backgroundColor="#FEE2E2"
      />
    </Box>
  );
}
