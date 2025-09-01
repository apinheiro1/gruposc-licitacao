import UploadFileIcon from "@mui/icons-material/UploadFile";
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
  CircularProgress,
  Divider,
  DialogActions,
} from "@mui/material";
import { AgTable, Button, Card } from "gruposc-ui";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import AutoSizer from "react-virtualized-auto-sizer";
import importacaoService from "../services/ImportacaoService";

export function UploadArquivoItensConcorrentes() {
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
  const [apiResult, setApiResult] = useState<
    { id: number; descricao: string; isValid: boolean; resultado: string }[]
  >([]);
  const [openConfirmImportDialog, setOpenConfirmImportDialog] = useState(false);
  const [loadingImport, setLoadingImport] = useState(false);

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
      {
        field: "descricao",
        headerName: "Nome Concorrente",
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

  async function decodeWithFallback(file: File) {
    const buf = await file.arrayBuffer();
    let dec = new TextDecoder("utf-8", { fatal: false });
    let text = dec.decode(buf);

    const replacementCount = (text.match(/\uFFFD/g) || []).length;
    if (replacementCount > 0) {
      try {
        dec = new TextDecoder("windows-1252", { fatal: false });
        const text1252 = dec.decode(buf);
        const repl1252 = (text1252.match(/\uFFFD/g) || []).length;
        if (repl1252 < replacementCount) return text1252;
      } catch {}

      try {
        dec = new TextDecoder("iso-8859-1", { fatal: false });
        const textLatin1 = dec.decode(buf);
        const replLatin1 = (textLatin1.match(/\uFFFD/g) || []).length;
        if (replLatin1 < replacementCount) return textLatin1;
      } catch {}
    }

    return text;
  }

  async function submitFileUpload() {
    if (!file) {
      toast.warning("Nenhum arquivo selecionado");
      return;
    }

    try {
      const text = await decodeWithFallback(file);
      const lines = text
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      const formattedData = lines.map((line, index) => {
        const [descricao, isValid, resultado] = line.split(";");
        return {
          id: index + 1,
          descricao,
          isValid,
          resultado,
        };
      });

      if (formattedData) {
        importacaoService
          .validarLoteConcorrentes(formattedData)
          .then((response) => {
            if (formattedData.length == 0)
              return toast.error("Nenhum arquivo selecionado para envio!");

            toast.success("Arquivo validado com sucesso!");
            setDataJson(response);
            setValidateStats({
              total: response.length,
              ok: response.filter((item) => item.isValid).length,
              error: response.filter((item) => !item.isValid).length,
            });
          })
          .catch(() => {
            toast.error("Erro tentando importar arquivo.");
          });
      }
    } catch (error) {
      toast.error("Erro ao processar o arquivo.");
      console.error(error);
    }
  }

  function clearList() {
    setDataJson([]);
    setFile(null);
    setFileName("");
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

    if (apiResult?.length > 0) {
      return (
        <Stack sx={{ mb: 2, width: 400 }}>
          <Typography>Resultado da Importação:</Typography>
          <Typography>Linhas no arquivo: {dataJson.length}</Typography>
          <Typography>Linhas importadas: {validateStats.total}</Typography>
          <Typography>Importação Ok: {apiResult?.length}</Typography>
          <Typography>Erros de importação: {validateStats.error}</Typography>
          <Divider sx={{ borderColor: "#000" }} />
          <Typography>Inseridos: {apiResult?.length}</Typography>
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
    if (apiResult?.length === 0 && !loadingImport) {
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
    if (apiResult?.length > 0) {
      return (
        <Button
          variant="contained"
          onClick={() => setOpenConfirmImportDialog(false)}
        >
          Fechar
        </Button>
      );
    }
    if (!loadingImport) {
      return (
        <Button variant="contained" onClick={handleConfirmarImportacao}>
          Confirmar
        </Button>
      );
    }
  }

  function renderConfirmImportDialog() {
    return (
      <Dialog
        open={openConfirmImportDialog}
        onClose={() => setOpenConfirmImportDialog(false)}
      >
        <DialogTitle>
          {apiResult?.length > 0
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

  async function handleConfirmarImportacao() {
    try {
      setLoadingImport(true);
      const filteredDataJson = dataJson.filter((item) => item.isValid);
      const response = await importacaoService.confirmarImportacaoConcorrentes(
        filteredDataJson
      );
      setDataJson((prev) => prev.map((item) => ({ ...item, resultado: "OK" })));
      setApiResult(response);
    } catch (error) {
      toast.error("Erro confirmar importação.");
    } finally {
      setLoadingImport(false);
    }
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
                disabled={validateStats.ok === 0 || dataJson.some((item) => item.resultado === "OK")}
                variant="contained"
                color="primary"
                onClick={() =>
                  validateStats.ok === 0
                    ? () => {}
                    : setOpenConfirmImportDialog(true)
                }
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
          <AutoSizer>
            {({ width, height }) => (
              <AgTable
                columnDefs={getTableColumns()}
                rowData={dataJson}
                totalCount={dataJson.length}
                paginationType="infinite"
                pageSize={pageSize}
                loading={loadingImport}
                page={1}
                minHeight={height}
                width={width}
                getRowStyle={(params) => {
                  if (params.data && params.data.isValid === false) {
                    return { backgroundColor: "#F2DEDE" };
                  }
                  return {};
                }}
              />
            )}
          </AutoSizer>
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
