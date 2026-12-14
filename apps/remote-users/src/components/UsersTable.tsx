import { Link } from "react-router-dom";

import {
  Box,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";

import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import PersonSearchRoundedIcon from "@mui/icons-material/PersonSearchRounded";

import type { User } from "../mocks/users";

import UserAvatar from "./UserAvatar";
import UserStatusChip from "./UserStatusChip";

/**
 * Propriedades da tabela de usuários.
 */
interface UsersTableProps {
  users: User[];
}

/**
 * Tabela responsável pela apresentação dos usuários.
 *
 * Recebe os dados por propriedades, mantendo
 * os filtros e as regras de negócio separados
 * da camada de apresentação.
 */
export default function UsersTable({ users }: UsersTableProps) {
  return (
    <Box>
      <TableContainer
        sx={{
          border: "1px solid #E2E8F0",
          borderRadius: 2,
          overflowX: "auto",
        }}>
        <Table
          aria-label="Tabela de usuários"
          sx={{
            minWidth: 480,
          }}>
          {/* Cabeçalho da tabela */}
          <TableHead>
            <TableRow
              sx={{
                bgcolor: "#F8FAFC",

                "& .MuiTableCell-root": {
                  color: "text.secondary",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  py: 2,
                },
              }}>
              <TableCell>Usuário</TableCell>

              <TableCell>Status</TableCell>

              <TableCell align="right">Ações</TableCell>
            </TableRow>
          </TableHead>

          {/* Registros dos usuários */}
          <TableBody>
            {users.map((user) => (
              <TableRow
                key={user.id}
                hover
                sx={{
                  "&:last-child td, &:last-child th": {
                    borderBottom: 0,
                  },

                  "& .MuiTableCell-root": {
                    py: 2,
                  },
                }}>
                {/* Identificação do usuário */}
                <TableCell component="th" scope="row">
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}>
                    <UserAvatar name={user.name} />

                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        component={Link}
                        to={String(user.id)}
                        variant="body2"
                        sx={{
                          display: "block",
                          fontWeight: 600,
                          color: "text.primary",
                          textDecoration: "none",
                          overflowWrap: "anywhere",

                          "&:hover": {
                            color: "primary.main",
                            textDecoration: "underline",
                          },
                        }}>
                        {user.name}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          display: "block",
                          mt: 0.5,
                          overflowWrap: "anywhere",
                        }}>
                        {user.email}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>

                {/* Status do usuário */}
                <TableCell>
                  <UserStatusChip status={user.status} />
                </TableCell>

                {/* Acesso aos detalhes */}
                <TableCell align="right">
                  <Tooltip title="Visualizar detalhes">
                    <IconButton
                      component={Link}
                      to={String(user.id)}
                      aria-label={`Visualizar detalhes de ${user.name}`}
                      size="small"
                      sx={{
                        color: "primary.main",
                        bgcolor: "#EFF6FF",
                        width: 36,
                        height: 36,
                        borderRadius: 2,

                        "&:hover": {
                          bgcolor: "#DBEAFE",
                        },
                      }}>
                      <VisibilityRoundedIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}

            {/* Estado vazio da tabela */}
            {users.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={3}
                  sx={{
                    borderBottom: 0,
                  }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      gap: 1,
                      py: 5,
                      px: 2,
                    }}>
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "#F1F5F9",
                        color: "text.secondary",
                        borderRadius: "50%",
                        mb: 1,
                      }}>
                      <PersonSearchRoundedIcon sx={{ fontSize: 32 }} />
                    </Box>

                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Nenhum usuário encontrado.
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      Tente pesquisar utilizando outro nome ou e-mail.
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Quantidade de registros apresentados */}
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{
          display: "block",
          mt: 2,
        }}>
        Exibindo {users.length} {users.length === 1 ? "usuário" : "usuários"}
      </Typography>
    </Box>
  );
}
