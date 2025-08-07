import { Stack, Typography } from "@mui/material";
import { AgTable, Button, FileUploader, FileWithPath } from "gruposc-ui";
import {
  UploadArquivoItensTable,
  UploadArquivoItensTableImportType,
} from "../componente/UploadArquivoItensTable";
import { useNavigate } from "react-router";
import { useState } from "react";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { verifyDataFromImport } from "@/utils/verifyDataFromImport";
import ImportacaoDadosAdicionaisItensImportSchema from "./ImportacaoDadosAdicionaisItensImport.schema";
import { toast } from "react-toastify";

export default function ImportacaoDadosAdicionaisItensImport() {
  const [dataTable, setDataTable] = useState<
    UploadArquivoItensTableImportType[]
  >([]);

  const navigate = useNavigate();

  useDispatchRouteChangeEvent({
    data: { title: "Importação - Dados Adicionais Itens (Propostas)" },
  });

  async function onUpload(files: FileWithPath[]) {
    toast.dismiss();

    const result = await verifyDataFromImport(
      files[0],
      UploadArquivoItensTable.fieldMap,
      UploadArquivoItensTable.columnsToValidate,
      ImportacaoDadosAdicionaisItensImportSchema,
      {
        maxFileSize: 3000000,
        validateExtraColumns: (extraColumns) => {
          if (extraColumns.length > 0) {
            return `O arquivo possui colunas adicionais não permitidas: ${extraColumns.join(
              ", "
            )}`;
          }

          return null;
        },
      }
    );

    if (result.error) {
      toast.error(result.error);
      return;
    }

    setDataTable(result.parsed.data as UploadArquivoItensTableImportType[]);
  }

  function secondaryContent() {
    return (
      <Stack direction="column" gap={1}>
        <AgTable<UploadArquivoItensTableImportType>
          paginationType="infinite"
          rowData={dataTable}
          columnDefs={UploadArquivoItensTable.fileColumns as any}
        />
      </Stack>
    );
  }

  return (
    <Stack bgcolor={"#ECF0F3"} padding={1} borderRadius={1}>
      <Typography variant="h6" color="#000" marginBottom={1}>
        Importar arquivo
      </Typography>
      <FileUploader
        accept={{
          "text/csv": [".csv"],
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
            ".xlsx",
          ],
          "application/vnd.ms-excel": [".xls"],
        }}
        onUpload={onUpload}
        secondaryContent={secondaryContent()}
        showSecondaryContent={dataTable?.length > 0}
      />

      <Stack direction="row" justifyContent="flex-end" gap={1} marginTop={1}>
        <Button
          variant="outlined"
          color="primary"
          onClick={() => {
            navigate("/importacao-dados-adicionais-itens");
          }}
        >
          Voltar
        </Button>
        {dataTable.length > 0 && (
          <Button variant="contained" color="primary">
            Avançar
          </Button>
        )}
      </Stack>
    </Stack>
  );
}
