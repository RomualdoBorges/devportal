import { useMemo, useState } from "react";
import { Route, Routes } from "react-router-dom";
import {
  Badge,
  Button,
  Card,
  Input,
  Table,
  type TableColumn,
} from "@devportal/ui";

import { userReports, type UserReport } from "./data/reports";
import { downloadReportsCsv } from "./utils/exportCsv";

/**
 * Converte uma data ISO (YYYY-MM-DD)
 * para o formato brasileiro (DD/MM/YYYY).
 *
 * A conversão é feita diretamente para
 * evitar problemas de fuso horário.
 */
function formatDate(date: string): string {
  const [year, month, day] = date.split("-");

  return `${day}/${month}/${year}`;
}

/**
 * Página principal do Remote Reports.
 *
 * Apresenta os registros simulados utilizando
 * os componentes compartilhados do DevPortal.
 */
function ReportsPage() {
  /**
   * Estados dos filtros do relatório.
   */
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Todos");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  /**
   * Aplica todos os filtros simultaneamente.
   *
   * useMemo evita recalcular a lista quando
   * nenhum dos filtros é alterado.
   */
  const filteredReports = useMemo(() => {
    const term = search.trim().toLowerCase();

    return userReports.filter((user) => {
      // Pesquisa pelo nome ou e-mail.
      const matchesSearch =
        !term ||
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term);

      // Filtra pelo status selecionado.
      const matchesStatus = status === "Todos" || user.status === status;

      // Compara datas no formato ISO.
      const matchesStartDate = !startDate || user.createdAt >= startDate;

      const matchesEndDate = !endDate || user.createdAt <= endDate;

      return (
        matchesSearch && matchesStatus && matchesStartDate && matchesEndDate
      );
    });
  }, [search, status, startDate, endDate]);

  /**
   * Memoriza a definição das colunas.
   *
   * Como as colunas são estáticas, não precisam
   * ser recriadas a cada renderização.
   */
  const columns = useMemo<TableColumn<UserReport>[]>(
    () => [
      {
        key: "name",
        header: "Nome",
        render: (user) => user.name,
      },
      {
        key: "email",
        header: "E-mail",
        render: (user) => user.email,
      },
      {
        key: "status",
        header: "Status",
        render: (user) => (
          <Badge variant={user.status === "Ativo" ? "success" : "neutral"}>
            {user.status}
          </Badge>
        ),
      },
      {
        key: "createdAt",
        header: "Data de cadastro",
        render: (user) => formatDate(user.createdAt),
      },
    ],
    [],
  );

  return (
    <section>
      <h2>Relatórios</h2>

      <p>Consulte e exporte os relatórios do DevPortal.</p>

      <div style={{ marginTop: "24px" }}>
        <Card
          title="Relatórios de usuários"
          description="Visualize os registros cadastrados no portal.">
          {/* Filtros do relatório. */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "16px",
              marginBottom: "24px",
            }}>
            <Input
              id="search-reports"
              label="Buscar usuários"
              type="search"
              placeholder="Nome ou e-mail"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <div>
              <label htmlFor="status-filter">Status</label>
              <select
                id="status-filter"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                style={{
                  display: "block",
                  width: "100%",
                  padding: "10px",
                  marginTop: "8px",
                }}>
                <option value="Todos">Todos</option>
                <option value="Ativo">Ativo</option>
                <option value="Inativo">Inativo</option>
              </select>
            </div>

            <Input
              id="start-date"
              label="Data inicial"
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
            />

            <Input
              id="end-date"
              label="Data final"
              type="date"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
            />
          </div>

          {/* Resumo e exportação dos registros filtrados. */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              flexWrap: "wrap",
              marginBottom: "16px",
            }}>
            <p>
              <strong>{filteredReports.length}</strong> registro(s)
              encontrado(s).
            </p>

            <Button
              variant="primary"
              size="md"
              disabled={filteredReports.length === 0}
              onClick={() => downloadReportsCsv(filteredReports)}>
              Exportar CSV
            </Button>
          </div>

          <Table
            columns={columns}
            data={filteredReports}
            getRowKey={(user) => user.id}
            emptyMessage="Nenhum registro encontrado."
          />
        </Card>
      </div>
    </section>
  );
}

/**
 * Rotas internas do Remote Reports.
 *
 * O BrowserRouter é fornecido pelo Host
 * ou pelo ponto de entrada independente.
 */
export default function ReportsRoutes() {
  return (
    <Routes>
      <Route index element={<ReportsPage />} />
    </Routes>
  );
}
