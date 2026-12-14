import {
  Box,
  Button,
  InputAdornment,
  MenuItem,
  TextField,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import FilterAltOffRoundedIcon from "@mui/icons-material/FilterAltOffRounded";

import type { UserStatus } from "../mocks/users";

/**
 * Tipos de filtros de status disponíveis.
 */
export type UserStatusFilter = "all" | UserStatus;

/**
 * Propriedades dos filtros de usuários.
 */
interface UsersFiltersProps {
  search: string;
  status: UserStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: UserStatusFilter) => void;
  onClearFilters: () => void;
}

/**
 * Componente responsável pela apresentação
 * dos filtros da listagem de usuários.
 */
export default function UsersFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onClearFilters,
}: UsersFiltersProps) {
  // Identifica se existe algum filtro aplicado.
  const hasFilters = search.length > 0 || status !== "all";

  return (
    <Box
      component="section"
      aria-label="Filtros de usuários"
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          md: "minmax(0, 1fr) 200px auto",
        },
        alignItems: "center",
        gap: 2,
        mb: 3,
      }}>
      {/* Pesquisa por nome ou e-mail */}
      <TextField
        id="search-users"
        label="Buscar usuários"
        placeholder="Digite um nome ou e-mail"
        type="search"
        size="small"
        fullWidth
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon
                  fontSize="small"
                  sx={{ color: "text.secondary" }}
                />
              </InputAdornment>
            ),
          },
        }}
      />

      {/* Filtro por situação cadastral */}
      <TextField
        id="filter-user-status"
        select
        label="Status"
        size="small"
        fullWidth
        value={status}
        onChange={(event) =>
          onStatusChange(event.target.value as UserStatusFilter)
        }>
        <MenuItem value="all">Todos os status</MenuItem>

        <MenuItem value="active">Ativos</MenuItem>

        <MenuItem value="inactive">Inativos</MenuItem>
      </TextField>

      {/* Limpeza dos filtros aplicados */}
      <Button
        variant="outlined"
        color="inherit"
        startIcon={<FilterAltOffRoundedIcon />}
        disabled={!hasFilters}
        onClick={onClearFilters}
        sx={{
          minHeight: 40,
          whiteSpace: "nowrap",
          borderColor: "#CBD5E1",
          color: "text.secondary",
        }}>
        Limpar filtros
      </Button>
    </Box>
  );
}
