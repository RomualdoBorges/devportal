import { TablePagination } from "@mui/material";

/**
 * Propriedades da paginação de usuários.
 */
interface UsersPaginationProps {
  count: number;
  page: number;
  rowsPerPage: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
}

/**
 * Componente responsável pela apresentação
 * e navegação entre as páginas de usuários.
 */
export default function UsersPagination({
  count,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}: UsersPaginationProps) {
  return (
    <TablePagination
      component="div"
      count={count}
      page={page}
      rowsPerPage={rowsPerPage}
      rowsPerPageOptions={[5, 10, 25, 50]}
      onPageChange={(_, newPage) => {
        onPageChange(newPage);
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
        borderTop: "1px solid #E2E8F0",
        mt: 2,
        color: "text.secondary",

        "& .MuiTablePagination-toolbar": {
          minHeight: 64,
          px: {
            xs: 0,
            sm: 2,
          },
          flexWrap: "wrap",
          justifyContent: {
            xs: "center",
            sm: "flex-end",
          },
          gap: {
            xs: 1,
            sm: 0,
          },
        },

        "& .MuiTablePagination-spacer": {
          display: {
            xs: "none",
            sm: "block",
          },
        },

        "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
          {
            fontSize: "0.875rem",
          },

        "& .MuiTablePagination-selectRoot": {
          mx: 1,
        },

        "& .MuiTablePagination-actions": {
          ml: 1,
        },
      }}
    />
  );
}
