
import { describe, expect, it } from "vitest";
import type { UserReport } from "../data/reports";
import { generateReportsCsv } from "./exportCsv";

/**
 * Registros simulados para testar
 * a geração do arquivo CSV.
 */
const reports: UserReport[] = [
  {
    id: 1,
    name: "Ana Silva",
    email: "ana@devportal.com",
    status: "Ativo",
    createdAt: "2026-01-15",
  },
  {
    id: 2,
    name: "Mariana Costa",
    email: "mariana@devportal.com",
    status: "Inativo",
    createdAt: "2026-03-05",
  },
];

describe("generateReportsCsv", () => {
  it("deve gerar o cabeçalho com separador ponto e vírgula", () => {
    const csv = generateReportsCsv(reports);

    expect(csv.split("\r\n")[0]).toBe(
      '"Nome";"E-mail";"Status";"Data de cadastro"',
    );
  });

  it("deve exportar todos os registros recebidos", () => {
    const csv = generateReportsCsv(reports);
    const lines = csv.split("\r\n");

    // Uma linha de cabeçalho e duas de dados.
    expect(lines).toHaveLength(3);

    expect(csv).toContain('"Ana Silva"');
    expect(csv).toContain('"Mariana Costa"');
  });

  it("deve formatar as datas no padrão brasileiro", () => {
    const csv = generateReportsCsv(reports);

    expect(csv).toContain('"15/01/2026"');
    expect(csv).toContain('"05/03/2026"');
  });

  it("deve gerar somente o cabeçalho quando não houver registros", () => {
    const csv = generateReportsCsv([]);

    expect(csv).toBe(
      '"Nome";"E-mail";"Status";"Data de cadastro"',
    );
  });

  it("deve escapar aspas presentes nos valores", () => {
    const specialReports: UserReport[] = [
      {
        id: 3,
        name: 'João "Junior" Silva',
        email: "joao@devportal.com",
        status: "Ativo",
        createdAt: "2026-04-10",
      },
    ];

    const csv = generateReportsCsv(specialReports);

    // Aspas internas são duplicadas conforme o padrão CSV.
    expect(csv).toContain('"João ""Junior"" Silva"');
  });

  it("deve proteger valores que começam com fórmulas", () => {
    const unsafeReports: UserReport[] = [
      {
        id: 4,
        name: "=1+1",
        email: "teste@devportal.com",
        status: "Ativo",
        createdAt: "2026-05-20",
      },
    ];

    const csv = generateReportsCsv(unsafeReports);

    // O apóstrofo impede a interpretação como fórmula.
    expect(csv).toContain('"\'=1+1"');
  });
});
