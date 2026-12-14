import { useMemo } from "react";
import { Box } from "@mui/material";

import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import PersonAddAlt1RoundedIcon from "@mui/icons-material/PersonAddAlt1Rounded";
import PersonOffRoundedIcon from "@mui/icons-material/PersonOffRounded";

import { useUsers } from "../hooks/useUsers";
import UserStatCard from "./UserStatCard";

/**
 * Apresenta uma visão geral dos usuários cadastrados.
 *
 * Os indicadores são calculados a partir do estado
 * compartilhado do microfrontend.
 */
export default function UsersOverview() {
  const { users } = useUsers();

  // Recalcula os indicadores somente quando
  // a lista de usuários é alterada.
  const statistics = useMemo(() => {
    const total = users.length;

    const active = users.filter((user) => user.status === "active").length;

    const inactive = users.filter((user) => user.status === "inactive").length;

    return {
      total,
      active,
      inactive,
    };
  }, [users]);

  return (
    <Box
      component="section"
      aria-label="Indicadores de usuários"
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(3, minmax(0, 1fr))",
        },
        gap: {
          xs: 2,
          md: 3,
        },
      }}>
      {/* Total de usuários cadastrados */}
      <UserStatCard
        title="Total de usuários"
        value={statistics.total}
        description="Usuários cadastrados"
        icon={PeopleAltRoundedIcon}
        color="#2563EB"
        backgroundColor="#DBEAFE"
      />

      {/* Usuários com status ativo */}
      <UserStatCard
        title="Usuários ativos"
        value={statistics.active}
        description="Cadastros ativos"
        icon={PersonAddAlt1RoundedIcon}
        color="#059669"
        backgroundColor="#D1FAE5"
      />

      {/* Usuários com status inativo */}
      <UserStatCard
        title="Usuários inativos"
        value={statistics.inactive}
        description="Cadastros inativos"
        icon={PersonOffRoundedIcon}
        color="#DC2626"
        backgroundColor="#FEE2E2"
      />
    </Box>
  );
}
