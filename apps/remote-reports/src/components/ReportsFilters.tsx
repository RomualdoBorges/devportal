import { Alert, Box, Button, InputAdornment, TextField } from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import FilterAltOffRoundedIcon from "@mui/icons-material/FilterAltOffRounded";

import type { UserStatus } from "../data/reports";

export type ReportStatusFilter = "Todos" | UserStatus;

export interface ReportFilters {
  search: string;
  status: ReportStatusFilter;
  startDate: string;
  endDate: string;
}

interface ReportsFiltersProps {
  filters: ReportFilters;
  onChange: (filters: ReportFilters) => void;
  onClear: () => void;
}

/**
 * Filtros controlados do relatório.
 * A página principal permanece responsável pelo estado.
 */
export function ReportsFilters({
  filters,
  onChange,
  onClear,
}: ReportsFiltersProps) {
  const hasFilters =
    filters.search !== "" ||
    filters.status !== "Todos" ||
    filters.startDate !== "" ||
    filters.endDate !== "";

  const invalidPeriod = Boolean(
    filters.startDate && filters.endDate && filters.startDate > filters.endDate,
  );

  return (
    <Box sx={{ display: "grid", gap: 2 }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            sm: "repeat(2, minmax(0, 1fr))",
            xl: "minmax(0, 2fr) repeat(3, minmax(0, 1fr))",
          },
          gap: 2,
        }}>
        <TextField
          id="search-reports"
          label="Buscar usuários"
          type="search"
          placeholder="Nome ou e-mail"
          size="small"
          fullWidth
          value={filters.search}
          onChange={(event) =>
            onChange({
              ...filters,
              search: event.target.value,
            })
          }
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          id="status-filter"
          label="Status"
          select
          size="small"
          fullWidth
          value={filters.status}
          onChange={(event) =>
            onChange({
              ...filters,
              status: event.target.value as ReportStatusFilter,
            })
          }
          slotProps={{
            select: {
              native: true,
            },
            inputLabel: {
              shrink: true,
            },
          }}>
          <option value="Todos">Todos</option>
          <option value="Ativo">Ativo</option>
          <option value="Inativo">Inativo</option>
        </TextField>

        <TextField
          id="start-date"
          label="Data inicial"
          type="date"
          size="small"
          fullWidth
          error={invalidPeriod}
          value={filters.startDate}
          onChange={(event) =>
            onChange({
              ...filters,
              startDate: event.target.value,
            })
          }
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
        />

        <TextField
          id="end-date"
          label="Data final"
          type="date"
          size="small"
          fullWidth
          error={invalidPeriod}
          value={filters.endDate}
          onChange={(event) =>
            onChange({
              ...filters,
              endDate: event.target.value,
            })
          }
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
        />
      </Box>

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<FilterAltOffRoundedIcon />}
          disabled={!hasFilters}
          onClick={onClear}>
          Limpar filtros
        </Button>
      </Box>

      {invalidPeriod && (
        <Alert severity="warning">
          A data inicial não pode ser posterior à data final.
        </Alert>
      )}
    </Box>
  );
}
