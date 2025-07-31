import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { verifyDataFromImport } from "@/utils/verifyDataFromImport";
import { Stack, Typography } from "@mui/material";
import { AgTable, Button, FileUploader, FileWithPath } from "gruposc-ui";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import ConcorrentesImportSchema from "./ConcorrentesImportSchema";
import { ConcorrentesImportTable, ConcorrentesImportTableType } from "../components/ConcorrentesImportTable";

export default function ConcorrentesImport() {
  const [dataTable, setDataTable] = useState<ConcorrentesImportTableType[]>([]);

  const navigate = useNavigate();

  useDispatchRouteChangeEvent({
    data: { title: "Importação - Concorrentes" },
  });

  
  async function onUpload(files: FileWithPath[]) {
    toast.dismiss();

    const result = await verifyDataFromImport(
      files[0],
      ConcorrentesImportTable.fieldMap,
      ConcorrentesImportTable.columnsToValidate,
      ConcorrentesImportSchema,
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

    setDataTable(result.parsed.data as ConcorrentesImportTableType[]);
  }

  function secondaryContent() {
    return (
      <Stack direction="column" gap={1}>
        <AgTable<ConcorrentesImportTableType>
          paginationType="infinite"
          rowData={dataTable}
          columnDefs={ConcorrentesImportTable.fileColumns as any}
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
            navigate("/importacao-Concorrentes");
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
