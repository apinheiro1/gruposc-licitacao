import dayjs from "dayjs";
import { AgColDef } from "gruposc-ui";

const columns: AgColDef<any>[] =
  [
    {
      field: "codContrato",
      headerName: "Contrato/Licitação",
      minWidth: 150
    },
    {
      field: "codEmpenho",
      headerName: "Empenho/Documento",
      minWidth: 150
    },
    {
      field: "cnpj",
      headerName: "CNPJ",
      minWidth: 150
    },
    {
      field: "razaoSocial",
      headerName: "Razão Social",
      minWidth: 250
    },
    {
      field: "cd",
      headerName: "CD",
      minWidth: 100
    },
    {
      field: "status",
      headerName: "Status",
      minWidth: 150
    },
    {
      field: "dtEmpenho",
      headerName: "Data do Empenho",
      minWidth: 150,
      cellRenderer: ({ data: row }) =>
        dayjs(row?.dtEmpenho).format("DD/MM/YYYY"),
    },
    {
      field: "emissor",
      headerName: "Emissor",
      minWidth: 150
    },
    {
      field: "tpCredito",
      headerName: "Tipo de Crédito",
      minWidth: 150
    },
  ];

  export const ModalPesquisarClienteTableColumns = {
    columns
  }