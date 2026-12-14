import { Box, Chip } from "@mui/material";

import type { UserStatus } from "../mocks/users";

/**
 * Propriedades do componente de status.
 */
interface UserStatusChipProps {
  status: UserStatus;
}

/**
 * Configuração visual de cada status disponível.
 */
const statusConfig = {
  active: {
    label: "Ativo",
    color: "#047857",
    backgroundColor: "#D1FAE5",
    dotColor: "#059669",
  },
  inactive: {
    label: "Inativo",
    color: "#B91C1C",
    backgroundColor: "#FEE2E2",
    dotColor: "#DC2626",
  },
} as const;

/**
 * Componente reutilizável para apresentar
 * a situação de um usuário.
 */
export default function UserStatusChip({ status }: UserStatusChipProps) {
  const config = statusConfig[status];

  return (
    <Chip
      label={config.label}
      size="small"
      icon={
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            bgcolor: config.dotColor,
          }}
        />
      }
      sx={{
        height: 26,
        bgcolor: config.backgroundColor,
        color: config.color,
        fontWeight: 600,
        fontSize: "0.75rem",
        borderRadius: 10,

        "& .MuiChip-icon": {
          ml: 1.25,
          mr: -0.25,
        },

        "& .MuiChip-label": {
          px: 1.25,
        },
      }}
    />
  );
}
