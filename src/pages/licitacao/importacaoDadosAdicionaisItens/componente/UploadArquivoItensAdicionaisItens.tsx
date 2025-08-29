import { useRef, useState } from "react";
import {
  Box,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { AgTable, Button, Card } from "gruposc-ui";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import { toast } from "react-toastify";
import ImportacaoDadosAdicionaisItensService from "../services/ImportacaoDadosAdicionaisItensService";
import {
  ImportacaoDadosAdicionaisItensApiListValidate,
} from "../types/ImportacaoDadosAdicionaisItensTypes";
import { downloadBlobFile } from "@/utils/downloadBlobFile";

export function UploadArquivoItensAdicionaisItens() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const pageSize = 50;
  const [dataJson, setDataJson] = useState([]);
  const [validateStats, setValidateStats] = useState({
    total: 0,
    ok: 0,
    error: 0,
  });
  const [apiResult, setApiResult] = useState({
    atualizados: 0,
    criados: 0,
    deletados: 0,
    total: 0,
  });
  const [openConfirmImportDialog, setOpenConfirmImportDialog] = useState(false);
  const [loadingImport, setLoadingImport] = useState(false);

  function getTableColumns() {
    const columns = [
      {
        field: "posicao",
        headerName: "Linha",
        cellRenderer: (params) => {
          const {
            node: { rowIndex },
          } = params;
          return rowIndex + 1;
        },
        maxWidth: 100,
        minWidth: 100,
      },
      { field: "itemId", headerName: "Item ID", maxWidth: 100, minWidth: 100 },
      {
        field: "descricao",
        headerName: "Nome Produto",
      },
      { field: "rms", headerName: "RMS", maxWidth: 180, minWidth: 180 },
      {
        field: "codGGREM",
        headerName: "Cod. GGREM",
        maxWidth: 180,
        minWidth: 180,
      },
      {
        field: "validade",
        headerName: "Validade",
        maxWidth: 120,
        minWidth: 120,
      },
      {
        field: "procedencia",
        headerName: "Procedência",
      },
      {
        field: "fabricante",
        headerName: "Fabricante",
      },
      {
        field: "excluir",
        headerName: "Excluir",
        maxWidth: 120,
        minWidth: 120,
        cellRenderer: ({ data: row }) => (row.excluir ? "Sim" : "Não"),
      },
      {
        field: "validacao",
        headerName: "Validação",
        cellRenderer: ({ data: row }) => (row.validacao ? row.validacao : "OK"),
        minWidth: 150,
      },

      {
        field: "resultado",
        headerName: "Resultado",
        cellRenderer: ({ data: row }) => (row.resultado ? "OK" : ""),
      },
    ];

    return columns;
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = e.target.files?.[0] || null;

    if (selectedFile) {
      const name = selectedFile.name.toLowerCase();
      const isValid = name.endsWith(".txt") || name.endsWith(".csv");

      if (!isValid) {
        toast.error("Somente arquivos txt ou csv são aceitos");
        e.target.value = "";
        setFile(null);
        setFileName("");
        return;
      }

      setFile(selectedFile);
      setFileName(selectedFile.name);
    }
  }

  function clearList() {
    setDataJson([]);
    setFile(null);
    setFileName("");
  }

  async function submitFileUpload() {
    if (!file) {
      toast.warning("Nenhum arquivo selecionado");
      return;
    }

    try {
      const text = await file.text();
      const lines = text
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      const formattedData = lines.slice(1).map((line) => {
        const [id, rms, codGgrem, validade, procedencia, fabricante, excluir] =
          line.split(";");

        return {
          itemId: id,
          rms: rms,
          codGGREM: codGgrem,
          validade: validade,
          procedencia: procedencia,
          fabricante: fabricante,
          excluir: Boolean(Number(excluir)),
        };
      });

      if (formattedData.length > 0) {
        ImportacaoDadosAdicionaisItensService.validateBatch(formattedData)
          .then((response: ImportacaoDadosAdicionaisItensApiListValidate[]) => {
            setValidateStats({
              error: response.filter((item) => !item.isValid).length,
              ok: response.filter((item) => item.isValid).length,
              total: response.length,
            });
            toast.success("Arquivo validado com sucesso!");
            setDataJson(response);

            return response
          })
          .catch((err) => {
            toast.error("Erro tentando importar arquivo.");
            return err
          });
      } else {
        toast.error("Nenhum arquivo selecionado para envio!");
      }
    } catch (error) {
      toast.error("Erro ao processar o arquivo.");
      console.error(error);
    }
  }

  async function handleConfirmarImportacao() {
    setLoadingImport(true);
    const body = dataJson.map((item) => ({
      rms: item.rms,
      codGGREM: item.codGGREM,
      validade: item.validade,
      procedencia: item.procedencia,
      fabricante: item.fabricante,
      itemId: item.itemId,
      excluir: item.excluir,
    }));

    ImportacaoDadosAdicionaisItensService.confirmImport(body)
      .then((response: any) => {
        console.log(response);
        setDataJson([
          ...dataJson.map((item) => ({ ...item, resultado: "OK" })),
        ]);
        setApiResult({
          atualizados: response.atualizados,
          criados: response.criados,
          deletados: response.deletados,
          total: response.total,
        });
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }

        return response
      })
      .catch((error) => {
        toast.error("Erro confirmar importação.");
        return error
      })
      .finally(() => {
        setLoadingImport(false);
      });
  }

  function renderDialogContent() {
    if (loadingImport) {
      return (
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          sx={{ mb: 2, width: 400 }}
        >
          <CircularProgress />
        </Stack>
      );
    }

    if (dataJson.some((item) => item.resultado === "OK")) {
      return (
        <Stack sx={{ mb: 2, width: 400 }}>
          <Typography>Linhas no arquivo: {dataJson.length}</Typography>
          <Typography>
            Linhas importadas:{" "}
            {dataJson.filter((item) => item.resultado === "OK").length}
          </Typography>
          <Typography>Importação OK: {apiResult.total}</Typography>
          <Divider sx={{ borderColor: "#000" }} />
          <Typography>Inseridos: {apiResult.criados}</Typography>
          <Typography>Atualizados: {apiResult.atualizados}</Typography>
          <Typography>Excluídos: {apiResult.deletados}</Typography>
        </Stack>
      );
    }

    return (
      <Typography sx={{ mb: 2, width: 400 }}>
        Deseja confirmar a importação?
      </Typography>
    );
  }

  function renderCancelDialogButton() {
    if (!dataJson.some((item) => item.resultado === "OK")) {
      return (
        <Button
          variant="outlined"
          onClick={() => setOpenConfirmImportDialog(false)}
        >
          Cancelar
        </Button>
      );
    }
  }

  function renderConfirmDialogButton() {
    if (dataJson.some((item) => item.resultado === "OK")) {
      return (
        <Button
          variant="contained"
          onClick={() => setOpenConfirmImportDialog(false)}
        >
          Fechar
        </Button>
      );
    }

    return (
      <Button variant="contained" onClick={handleConfirmarImportacao}>
        Confirmar
      </Button>
    );
  }

  function renderConfirmImportDialog() {
    return (
      <Dialog
        open={openConfirmImportDialog}
        onClose={() => setOpenConfirmImportDialog(false)}
      >
        <DialogTitle>
          {dataJson.some((item) => item.resultado === "OK")
            ? "Resultado da Importação:"
            : "Confirmar Importação"}
        </DialogTitle>
        <DialogContent>{renderDialogContent()}</DialogContent>
        <DialogActions>
          {renderCancelDialogButton()}
          {renderConfirmDialogButton()}
        </DialogActions>
      </Dialog>
    );
  }

  function handleExportErrors() {
    ImportacaoDadosAdicionaisItensService.exportErrors(dataJson)
      .then((response: any) => {
        downloadBlobFile(
          response as BlobPart,
          `erros-${fileName.split(".")[0]}`,
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        return response;
      })
      .catch((error) => {
        toast.error("Erro ao exportar erros.");
        return error
      });
  }

  return (
    <Stack>
      {dataJson.length > 0 ? (
        <Stack gap={2}>
          <Card>
            <Stack
              direction="row"
              justifyContent="end"
              alignItems="center"
              flexWrap="wrap"
              gap={1}
              width="100%"
            >
              <Button
                disabled={
                  validateStats.error > 0 ||
                  dataJson.some((item) => item.resultado === "OK")
                }
                variant="contained"
                color="primary"
                onClick={() => setOpenConfirmImportDialog(true)}
              >
                Confirmar Importação
              </Button>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => clearList()}
              >
                Voltar
              </Button>
            </Stack>

            <Stack direction="column" gap={1} mt={2}>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2">
                  Arquivo enviado: {fileName}
                </Typography>
                {validateStats.error > 0 && (
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={handleExportErrors}
                  >
                    Exportar erros
                  </Button>
                )}
              </Stack>
              <Typography
                variant="body2"
                sx={{
                  color: "#9D8457",
                  backgroundColor: "#FCF8E3",
                  borderRadius: 1,
                  p: 1,
                  fontWeight: 500,
                  width: "max-content",
                }}
              >
                Linhas Analisadas: {validateStats.total}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "#3C763D",
                  backgroundColor: "#DFF0D8",
                  p: 1,
                  fontWeight: 500,
                  width: "max-content",
                  borderRadius: 1,
                }}
              >
                Linhas Ok: {validateStats.ok}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "#A94442",
                  backgroundColor: "#F2DEDE",
                  p: 1,
                  fontWeight: 500,
                  width: "max-content",
                  borderRadius: 1,
                }}
              >
                Linhas com Erro: {validateStats.error}
              </Typography>
            </Stack>
          </Card>

          <AgTable
            columnDefs={getTableColumns()}
            rowData={dataJson}
            totalCount={dataJson.length}
            paginationType="infinite"
            pageSize={pageSize}
            page={1}
            getRowStyle={(params) => {
              if (params.data && params.data.isValid === false) {
                return { backgroundColor: "#F2DEDE" };
              }
              return {};
            }}
          />
        </Stack>
      ) : (
        <Stack alignItems="center">
          <input
            ref={fileInputRef}
            type="file"
            style={{ display: "none" }}
            onChange={handleFileChange}
            id="upload-button-file"
            accept=".txt,.csv"
          />

          <label htmlFor="upload-button-file" style={{ cursor: "pointer" }}>
            <Box
              sx={{
                bgcolor: "#e0e0e0",
                border: "1px solid #888",
                borderRadius: "8px",
                p: 2,
                display: "flex",
                alignItems: "center",
                gap: 2,
                width: "100%",
                maxWidth: 500,
              }}
            >
              <Button
                variant="outlined"
                component="span"
                startIcon={<UploadFileIcon />}
              >
                Selecionar Arquivo
              </Button>

              <Typography
                variant="body2"
                sx={{ color: "#333", fontWeight: 500 }}
              >
                {fileName || "Nenhum arquivo selecionado"}
              </Typography>
            </Box>
          </label>

          <Button
            variant="contained"
            color="primary"
            onClick={submitFileUpload}
            sx={{ mt: 2 }}
          >
            Enviar Arquivo
          </Button>
        </Stack>
      )}

      {renderConfirmImportDialog()}
    </Stack>
  );
}
