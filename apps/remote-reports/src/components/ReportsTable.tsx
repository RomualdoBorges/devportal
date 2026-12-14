import {
  Avatar,
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";

import type { UserReport } from "../data/reports";

interface ReportsTableProps {
  reports: UserReport[];
}

/**
 * Converte uma data ISO para o formato brasileiro
 * sem introduzir problemas de fuso horário.
 */
function formatDate(date: string): string {
  const [year, month, day] = date.split("-");

  return `${day}/${month}/${year}`;
}

/**
 * Obtém as iniciais do primeiro e último nome.
 */
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);

  if (!parts[0]) {
    return "?";
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const avatarColors = [
  { color: "#1D4ED8", background: "#DBEAFE" },
  { color: "#047857", background: "#D1FAE5" },
  { color: "#6D28D9", background: "#EDE9FE" },
  { color: "#C2410C", background: "#FFEDD5" },
  { color: "#BE185D", background: "#FCE7F3" },
  { color: "#0E7490", background: "#CFFAFE" },
];

/**
 * Tabela de apresentação dos registros.
 * Não possui dependência da lógica de filtros ou exportação.
 */
export function ReportsTable({ reports }: ReportsTableProps) {
  return (
    <TableContainer
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        overflowX: "auto",
      }}>
      <Table
        aria-label="Tabela de relatórios de usuários"
        sx={{ minWidth: 520 }}>
        <TableHead>
          <TableRow sx={{ bgcolor: "action.hover" }}>
            <TableCell sx={{ fontWeight: 600 }}>Usuário</TableCell>

            <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>

            <TableCell sx={{ fontWeight: 600 }}>Data de cadastro</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {reports.map((report) => {
            const active = report.status === "Ativo";

            const avatarColor = avatarColors[report.id % avatarColors.length];

            return (
              <TableRow key={report.id} hover>
                <TableCell component="th" scope="row">
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                    }}>
                    <Avatar
                      aria-hidden="true"
                      sx={{
                        width: 40,
                        height: 40,
                        bgcolor: avatarColor.background,
                        color: avatarColor.color,
                        fontSize: "0.875rem",
                        fontWeight: 600,
                      }}>
                      {getInitials(report.name)}
                    </Avatar>

                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {report.name}
                      </Typography>

                      <Typography variant="caption" color="text.secondary">
                        {report.email}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>

                <TableCell>
                  <Chip
                    size="small"
                    label={report.status}
                    icon={
                      <Box
                        component="span"
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          bgcolor: active ? "#059669" : "#DC2626",
                        }}
                      />
                    }
                    sx={{
                      height: 26,
                      bgcolor: active ? "#D1FAE5" : "#FEE2E2",
                      color: active ? "#047857" : "#B91C1C",
                      fontWeight: 600,
                      fontSize: "0.75rem",
                      borderRadius: 10,
                      "& .MuiChip-icon": {
                        ml: 1,
                      },
                    }}
                  />
                </TableCell>

                <TableCell>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ whiteSpace: "nowrap" }}>
                    {formatDate(report.createdAt)}
                  </Typography>
                </TableCell>
              </TableRow>
            );
          })}

          {reports.length === 0 && (
            <TableRow>
              <TableCell colSpan={3}>
                <Box
                  sx={{
                    py: 6,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    gap: 1,
                  }}>
                  <SearchOffRoundedIcon
                    sx={{
                      fontSize: 48,
                      color: "text.secondary",
                    }}
                  />

                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Nenhum registro encontrado.
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    Altere os filtros para realizar uma nova consulta.
                  </Typography>
                </Box>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
