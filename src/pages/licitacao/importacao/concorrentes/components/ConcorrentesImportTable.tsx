import { AgColDef, ICellRendererParams } from "gruposc-ui";

export type ConcorrentesImportTableType = {
  linha: number;
  descricao: string;
  validação: string;
  resultado: string;
};

const fieldMap = {
  Descricao: "descricao",
};

const fileColumns: AgColDef<ConcorrentesImportTableType>[] = [
  {
    headerName: "Linha",
    field: "linha",
  },
  {
    headerName: "Nome Concorrente",
    field: "descricao",
  },
  {
    headerName: "Validação",
    field: "validação",
  },
  {
    headerName: "Resultado",
    field: "resultado",
  },
];

const columnsToValidate = [
  "ID",
  "PRODUTO",
  "RMS",
  "GREM",
  "VALIDADE",
  "PROCEDENCIA",
  "EXCLUIR",
];

export const ConcorrentesImportTable = {
  fileColumns,
  columnsToValidate,
  fieldMap,
};
