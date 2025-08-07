import { AgColDef, ICellRendererParams } from "gruposc-ui";

export type UploadArquivoItensTableImportType = {
  id: number;
  produto: number;
  rms: number;
  grem: number;
  validade: string;
  procedencia: string;
  excluir: string;
};

const fieldMap = {
  ID: "id",
  PRODUTO: "produto",
  RMS: "rms",
  GREM: "grem",
  VALIDADE: "validade",
  PROCEDENCIA: "procedencia",
  EXCLUIR: "excluir",
};

const fileColumns: AgColDef<UploadArquivoItensTableImportType>[] = [
  {
    headerName: "ID",
    field: "id",
  },
  {
    headerName: "Produto",
    field: "produto",
  },
  {
    headerName: "RMS",
    field: "rms",
  },
  {
    headerName: "GREM",
    field: "grem",
  },
  {
    headerName: "Validade",
    field: "validade",
  },
  {
    headerName: "Procedência",
    field: "procedencia",
  },
  {
    headerName: "Excluir",
    field: "excluir",
    cellRenderer: (params: ICellRendererParams) => {
      return params.data?.excluir == "S" ? "Sim" : "Não";
    },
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

export const UploadArquivoItensTable = {
  fileColumns,
  columnsToValidate,
  fieldMap,
};
