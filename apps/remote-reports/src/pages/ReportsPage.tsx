import { useCallback, useMemo, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Typography,
} from "@mui/material";

import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";

import { ReportsBanner } from "../components/ReportsBanner";
import { ReportsOverview } from "../components/ReportsOverview";
import {
  ReportsFilters,
  type ReportFilters,
} from "../components/ReportsFilters";
import { ReportsTable } from "../components/ReportsTable";
import { ReportsPagination } from "../components/ReportsPagination";

import { userReports } from "../data/reports";
import { downloadReportsCsv } from "../utils/exportCsv";

const initialFilters: ReportFilters = {
  search: "",
  status: "Todos",
  startDate: "",
  endDate: "",
};

/**
 * Página principal do Remote Reports.
 *
 * Centraliza os filtros, a paginação e a exportação.
 */
export default function ReportsPage() {
  const [filters, setFilters] = useState<ReportFilters>(initialFilters);

  const [page, setPage] = useState(0);

  const [rowsPerPage, setRowsPerPage] = useState(10);

  /**
   * Aplica simultaneamente os filtros selecionados.
   */
  const filteredReports = useMemo(() => {
    const term = filters.search.trim().toLowerCase();

    const invalidPeriod =
      filters.startDate &&
      filters.endDate &&
      filters.startDate > filters.endDate;

    if (invalidPeriod) {
      return [];
    }

    return userReports.filter((report) => {
      const matchesSearch =
        !term ||
        report.name.toLowerCase().includes(term) ||
        report.email.toLowerCase().includes(term);

      const matchesStatus =
        filters.status === "Todos" || report.status === filters.status;

      const matchesStartDate =
        !filters.startDate || report.createdAt >= filters.startDate;

      const matchesEndDate =
        !filters.endDate || report.createdAt <= filters.endDate;

      return (
        matchesSearch && matchesStatus && matchesStartDate && matchesEndDate
      );
    });
  }, [filters]);

  /**
   * Garante que a página atual permaneça válida.
   */
  const currentPage = Math.min(
    page,
    Math.max(0, Math.ceil(filteredReports.length / rowsPerPage) - 1),
  );

  /**
   * Seleciona apenas os registros da página atual.
   */
  const paginatedReports = useMemo(() => {
    const start = currentPage * rowsPerPage;

    return filteredReports.slice(start, start + rowsPerPage);
  }, [filteredReports, currentPage, rowsPerPage]);

  const handleFiltersChange = useCallback((nextFilters: ReportFilters) => {
    setFilters(nextFilters);
    setPage(0);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters(initialFilters);
    setPage(0);
  }, []);

  const handlePageChange = useCallback((nextPage: number) => {
    setPage(nextPage);
  }, []);

  const handleRowsPerPageChange = useCallback((nextRowsPerPage: number) => {
    setRowsPerPage(nextRowsPerPage);
    setPage(0);
  }, []);

  /**
   * Exporta todos os registros filtrados,
   * independentemente da página exibida.
   */
  const handleExport = useCallback(() => {
    if (filteredReports.length > 0) {
      downloadReportsCsv(filteredReports);
    }
  }, [filteredReports]);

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
          Relatórios
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Consulte e exporte os relatórios do DevPortal.
        </Typography>
      </Box>

      <ReportsBanner />

      <ReportsOverview reports={filteredReports} />

      <Card
        component="section"
        aria-labelledby="reports-table-title"
        variant="outlined"
        sx={{ minWidth: 0 }}>
        <CardContent
          sx={{
            p: { xs: 2, md: 3 },
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}>
          <Box>
            <Typography id="reports-table-title" variant="h6" component="h2">
              Relatórios de usuários
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Visualize os registros cadastrados no portal.
            </Typography>
          </Box>

          <ReportsFilters
            filters={filters}
            onChange={handleFiltersChange}
            onClear={handleClearFilters}
          />

          <Divider />

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "stretch", sm: "center" },
              justifyContent: "space-between",
              gap: 2,
            }}>
            <Typography
              variant="body2"
              color="text.secondary"
              aria-live="polite">
              <strong>{filteredReports.length}</strong> registro(s)
              encontrado(s).
            </Typography>

            <Button
              variant="contained"
              startIcon={<DownloadRoundedIcon />}
              disabled={filteredReports.length === 0}
              onClick={handleExport}>
              Exportar CSV
            </Button>
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <ReportsTable reports={paginatedReports} />

            <ReportsPagination
              count={filteredReports.length}
              page={currentPage}
              rowsPerPage={rowsPerPage}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleRowsPerPageChange}
            />
          </Box>
        </CardContent>
      </Card>

      <Alert severity="info">
        Os relatórios utilizam dados simulados. A exportação CSV considera todos
        os registros que correspondem aos filtros selecionados.
      </Alert>
    </Box>
  );
}
