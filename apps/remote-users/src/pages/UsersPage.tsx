import { useCallback, useEffect, useMemo, useState } from "react";

import { Link, useLocation, useNavigate } from "react-router-dom";

import { Box, Button, Card, CardContent, Typography } from "@mui/material";

import PersonAddAlt1RoundedIcon from "@mui/icons-material/PersonAddAlt1Rounded";

import { useUsers } from "../hooks/useUsers";

import UsersOverview from "../components/UsersOverview";
import UsersTable from "../components/UsersTable";
import UsersPagination from "../components/UsersPagination";
import UserRegistrationSnackbar from "../components/UserRegistrationSnackbar";

import UsersFilters, {
  type UserStatusFilter,
} from "../components/UsersFilters";

/**
 * Página de gerenciamento de usuários.
 *
 * Centraliza os estados dos filtros e da paginação,
 * mantendo os componentes visuais independentes.
 */
export default function UsersPage() {
  const { users } = useUsers();

  // Acessa o estado de navegação do React Router.
  const location = useLocation();
  const navigate = useNavigate();

  // Recupera a confirmação enviada pelo formulário.
  const registeredUserName =
    typeof location.state?.registeredUserName === "string"
      ? location.state.registeredUserName
      : "";

  // Estados da notificação de sucesso.
  const [notificationName] = useState(registeredUserName);

  const [notificationOpen, setNotificationOpen] = useState(
    Boolean(registeredUserName),
  );

  // Estados dos filtros.
  const [search, setSearch] = useState("");

  const [status, setStatus] = useState<UserStatusFilter>("all");

  // Estados da paginação.
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  /**
   * Consome a confirmação recebida pela navegação.
   *
   * Remove o estado do histórico para evitar que
   * a notificação reapareça ao atualizar a página.
   */
  useEffect(() => {
    if (!registeredUserName) {
      return;
    }

    navigate(
      {
        pathname: location.pathname,
        search: location.search,
        hash: location.hash,
      },
      {
        replace: true,
        state: null,
      },
    );
  }, [
    registeredUserName,
    navigate,
    location.pathname,
    location.search,
    location.hash,
  ]);

  /**
   * Fecha a notificação de sucesso.
   */
  const handleCloseNotification = useCallback(() => {
    setNotificationOpen(false);
  }, []);

  /**
   * Atualiza a pesquisa e retorna à primeira página.
   */
  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    setPage(0);
  }, []);

  /**
   * Atualiza o status e retorna à primeira página.
   */
  const handleStatusChange = useCallback((value: UserStatusFilter) => {
    setStatus(value);
    setPage(0);
  }, []);

  /**
   * Restaura os filtros iniciais.
   */
  const handleClearFilters = useCallback(() => {
    setSearch("");
    setStatus("all");
    setPage(0);
  }, []);

  /**
   * Atualiza a página atual.
   */
  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  /**
   * Atualiza a quantidade de registros por página.
   */
  const handleRowsPerPageChange = useCallback((value: number) => {
    setRowsPerPage(value);
    setPage(0);
  }, []);

  /**
   * Combina a pesquisa textual com o filtro de status.
   */
  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        !term ||
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term);

      const matchesStatus = status === "all" || user.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [users, search, status]);

  /**
   * Garante que a página atual permaneça válida,
   * mesmo quando a quantidade de usuários mudar.
   */
  const currentPage = Math.min(
    page,
    Math.max(0, Math.ceil(filteredUsers.length / rowsPerPage) - 1),
  );

  /**
   * Seleciona somente os registros da página atual.
   */
  const paginatedUsers = useMemo(() => {
    const start = currentPage * rowsPerPage;
    const end = start + rowsPerPage;

    return filteredUsers.slice(start, end);
  }, [filteredUsers, currentPage, rowsPerPage]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: {
          xs: 3,
          md: 4,
        },
        width: "100%",
        maxWidth: 1600,
        mx: "auto",
      }}>
      {/* Cabeçalho da página */}
      <Box
        sx={{
          display: "flex",
          flexDirection: {
            xs: "column",
            sm: "row",
          },
          alignItems: {
            xs: "stretch",
            sm: "center",
          },
          justifyContent: "space-between",
          gap: 2,
        }}>
        <Box>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontSize: {
                xs: "1.75rem",
                md: "2rem",
              },
              fontWeight: 700,
              color: "text.primary",
              mb: 0.75,
            }}>
            Gerenciamento de Usuários
          </Typography>

          <Typography variant="body1" color="text.secondary">
            Gerencie e acompanhe os usuários da plataforma.
          </Typography>
        </Box>

        {/* Acesso ao formulário de cadastro */}
        <Button
          component={Link}
          to="novo"
          variant="contained"
          startIcon={<PersonAddAlt1RoundedIcon />}
          sx={{
            flexShrink: 0,
            minHeight: 44,
            px: 2.5,
          }}>
          Cadastrar usuário
        </Button>
      </Box>

      {/* Indicadores gerais de usuários */}
      <UsersOverview />

      {/* Listagem, filtros e paginação */}
      <Card
        component="section"
        aria-labelledby="users-table-title"
        variant="outlined"
        sx={{
          borderRadius: 3,
          borderColor: "#E2E8F0",
          minWidth: 0,
        }}>
        <CardContent
          sx={{
            p: {
              xs: 2,
              md: 3,
            },
            "&:last-child": {
              pb: {
                xs: 2,
                md: 3,
              },
            },
          }}>
          <Typography
            id="users-table-title"
            variant="h6"
            component="h2"
            sx={{
              fontWeight: 600,
              mb: 0.5,
            }}>
            Usuários cadastrados
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Consulte e filtre os usuários cadastrados no portal.
          </Typography>

          {/* Filtros da listagem */}
          <UsersFilters
            search={search}
            status={status}
            onSearchChange={handleSearchChange}
            onStatusChange={handleStatusChange}
            onClearFilters={handleClearFilters}
          />

          {/* Registros da página atual */}
          <UsersTable users={paginatedUsers} />

          {/* Controles de paginação */}
          <UsersPagination
            count={filteredUsers.length}
            page={currentPage}
            rowsPerPage={rowsPerPage}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        </CardContent>
      </Card>

      {/* Confirmação de cadastro */}
      <UserRegistrationSnackbar
        open={notificationOpen}
        userName={notificationName}
        onClose={handleCloseNotification}
      />
    </Box>
  );
}
