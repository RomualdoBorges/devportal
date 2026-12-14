
import type { UserReport } from "../data/reports";

/**
 * Protege os valores do CSV contra caracteres
 * especiais e interpretação como fórmulas.
 */
function escapeCsv(value: string): string {
  const safeValue = /^[\s]*[=+\-@\t\r]/.test(value)
    ? `'${value}`
    : value;

  return `"${safeValue.replace(/"/g, '""')}"`;
}

/**
 * Converte os registros filtrados para CSV.
 *
 * O separador ponto e vírgula facilita
 * a leitura em versões brasileiras do Excel.
 */
export function generateReportsCsv(reports: UserReport[]): string {
  const header = [
    "Nome",
    "E-mail",
    "Status",
    "Data de cadastro",
  ];

  const rows = reports.map((user) => {
    const [year, month, day] = user.createdAt.split("-");

    return [
      user.name,
      user.email,
      user.status,
      `${day}/${month}/${year}`,
    ]
      .map(escapeCsv)
      .join(";");
  });

  return [header.map(escapeCsv).join(";"), ...rows].join("\r\n");
}

/**
 * Gera o arquivo e inicia o download
 * diretamente no navegador.
 */
export function downloadReportsCsv(reports: UserReport[]): void {
  const csv = generateReportsCsv(reports);

  // BOM UTF-8 para compatibilidade com Excel.
  const blob = new Blob(["\uFEFF", csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "relatorio-usuarios.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}
