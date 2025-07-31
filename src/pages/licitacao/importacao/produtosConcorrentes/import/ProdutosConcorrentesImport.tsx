import { Button } from "@mui/material";

import { useState } from "react";
import { ProdutosConcorrentesTable, ProdutosConcorrentesTableType } from "../components/ProdutosConcorrentesTable";
import { useNavigate } from "react-router";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { toast } from "react-toastify";
import { verifyDataFromImport } from "@/utils/verifyDataFromImport";
import { AgTable, FileUploader, FileWithPath } from "gruposc-ui";
import { ProdutosConcorrentesFormSchema } from "../form/ProdutosConcorrentesForm.schema";
import { Stack, Typography } from "@mui/material";

export default function ProdutosConcorrentesImport() {
  const [dataTable, setDataTable] = useState<ProdutosConcorrentesTableType[]>([]);

  const navigate = useNavigate();

  useDispatchRouteChangeEvent({
    data: { title: "Importação - Produtos Concorrentes" },
  });

  async function onUpload(files: FileWithPath[]) {
    toast.dismiss();

    const result = await verifyDataFromImport(
      files[0],
      ProdutosConcorrentesTable.fieldMap,
      ProdutosConcorrentesTable.columnsToValidate,
      ProdutosConcorrentesFormSchema,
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

    setDataTable(result.parsed.data as ProdutosConcorrentesTableType[]);
  }

  function secondaryContent() {
    return (
      <Stack direction="column" gap={1}>
        <AgTable<ProdutosConcorrentesTableType>
          paginationType="infinite"
          rowData={dataTable}
          columnDefs={ProdutosConcorrentesTable.fileColumns as any}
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
            navigate("/importacao-produtos-concorrentes");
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
