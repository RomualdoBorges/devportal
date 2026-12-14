import { TablePagination } from "@mui/material";

interface ReportsPaginationProps {
  count: number;
  page: number;
  rowsPerPage: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
}

/**
 * Paginação dos registros apresentados na tabela.
 */
export function ReportsPagination({
  count,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}: ReportsPaginationProps) {
  return (
    <TablePagination
      component="div"
      count={count}
      page={page}
      rowsPerPage={rowsPerPage}
      rowsPerPageOptions={[5, 10, 25, 50]}
      onPageChange={(_, nextPage) => {
        onPageChange(nextPage);
      }}
      onRowsPerPageChange={(event) => {
        onRowsPerPageChange(Number(event.target.value));
      }}
      labelRowsPerPage="Linhas por página:"
      labelDisplayedRows={({ from, to, count }) => `${from}–${to} de ${count}`}
      getItemAriaLabel={(type) => {
        switch (type) {
          case "first":
            return "Primeira página";

          case "last":
            return "Última página";

          case "next":
            return "Próxima página";

          case "previous":
            return "Página anterior";
        }
      }}
      sx={{
        "& .MuiTablePagination-toolbar": {
          flexWrap: "wrap",
          justifyContent: "flex-end",
          gap: 1,
          px: { xs: 0, sm: 2 },
          py: 1,
        },
        "& .MuiTablePagination-spacer": {
          display: { xs: "none", sm: "block" },
        },
        "& .MuiTablePagination-selectLabel": {
          fontSize: "0.75rem",
        },
        "& .MuiTablePagination-displayedRows": {
          fontSize: "0.75rem",
        },
      }}
    />
  );
}
