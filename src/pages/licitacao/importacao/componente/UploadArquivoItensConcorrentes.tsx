import UploadFileIcon from '@mui/icons-material/UploadFile'
import { Box, Dialog, DialogContent, DialogTitle, IconButton, Stack, Typography } from '@mui/material'
import { AgTable, Button, Card } from 'gruposc-ui'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import AutoSizer from 'react-virtualized-auto-sizer'
import importacaoService from "../services/ImportacaoService"

export function UploadArquivoItensConcorrentes({ onUploadSuccess }: any) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('');
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [dataJson, setDataJson] = useState([]);
  const [totalList, setTotalList] = useState([]);
  const [responseConfirmarImportacao, setResponseConfirmarImportacao] = useState([]);
  const [confirmarImportacao, setConfirmarImportacao] = useState(false);
  const [btnEnvioImportacao, setBtnEnvioImportacao] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = e.target.files?.[0] || null;

    if (selectedFile) {
      const name = selectedFile.name.toLowerCase();
      const isValid = name.endsWith('.txt') || name.endsWith('.csv');

      if (!isValid) {
        toast.error('Somente arquivos txt ou csv são aceitos');
        e.target.value = '';
        setFile(null);
        setFileName('');
        return;
      }

      setFile(selectedFile);
      setFileName(selectedFile.name);
    }
  }

  useEffect(() => {
    const todosInvalidos = dataJson.every(
      (item) => item.isValid === false || item.isValid === "false"
    );

    setConfirmarImportacao(!todosInvalidos);
  }, [dataJson]);

  function getTableColumns() {
    const columns = [
      {
        field: "id", headerName: "Linha",
        cellRenderer: (params) => {
          const { node: { rowIndex } } = params;
          return rowIndex + 1
        }
      },
      { field: "descricao", headerName: "Nome Concorrente" },
      { field: "isValid", headerName: "Validação", cellRenderer: ({ data: row }) => row.isValid ? "Ok" : "Não OK" },
      { field: "isValid", headerName: "Resultado", cellRenderer: ({ data: row }) => row.isValid ? "Ok" : "Não OK" },
    ];

    return columns;
  }

  async function decodeWithFallback(file: File) {
    const buf = await file.arrayBuffer();
    let dec = new TextDecoder('utf-8', { fatal: false });
    let text = dec.decode(buf);

    const replacementCount = (text.match(/\uFFFD/g) || []).length;
    if (replacementCount > 0) {

      try {
        dec = new TextDecoder('windows-1252', { fatal: false });
        const text1252 = dec.decode(buf);
        const repl1252 = (text1252.match(/\uFFFD/g) || []).length;
        if (repl1252 < replacementCount) return text1252;
      } catch {}

      try {
        dec = new TextDecoder('iso-8859-1', { fatal: false });
        const textLatin1 = dec.decode(buf);
        const replLatin1 = (textLatin1.match(/\uFFFD/g) || []).length;
        if (replLatin1 < replacementCount) return textLatin1;
      } catch {}
    }

    return text;
  }

  async function submitFileUpload() {
    if (!file) {
      toast.warning('Nenhum arquivo selecionado');
      return;
    }

    try {
      const text = await decodeWithFallback(file);
      const lines = text
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      const formattedData = lines.map((line, index) => {
        const [descricao, isValid, resultado] = line.split(';');
        return {
          id: index + 1,
          descricao,
          isValid,
          resultado,
        };
      });

      if (formattedData) {
        importacaoService.validarLoteConcorrentes(formattedData)
          .then((response) => {

            if (formattedData.length == 0)
              return toast.error('Nenhum arquivo selecionado para envio!');

            toast.success('Arquivo validado com sucesso!');
            setDataJson(response);
            onUploadSuccess?.(formattedData);
          })
          .catch((error) => {
            toast.error('Erro tentando importar arquivo.');
          });
      }
      setFile(null);
      setFileName('');
    } catch (error) {
      toast.error('Erro ao processar o arquivo.');
      console.error(error);
    }
  }

  function clearList() {
    setDataJson([]);
    setFile(null);
    setFileName('');
  }

  function handleCloseDialog() {
    setOpenDialog(false)
  }

  function showDialog() {
    return (
      <Dialog fullWidth open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle sx={{ m: 0, p: 2 }}>
          Resultado da Importação:
          <IconButton
            aria-label="close"
            onClick={handleCloseDialog}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
            }}
          >
            x
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: '16px 16px' }}>
          <Stack direction={'column'}>
            <strong>Total: {totalList.length}</strong>
            <strong>Importação Ok: {responseConfirmarImportacao.filter(item => !item.isValid).length}</strong>
            <strong>Erros de importação: {responseConfirmarImportacao.filter(item => item.isValid).length}</strong>
            <Stack direction='row' justifyContent={'center'} padding={2}>
              <Button
                variant='contained'
                color='primary'
                onClick={handleCloseDialog}
              > Ok </Button>
            </Stack>
          </Stack>


        </DialogContent>
      </Dialog>
    )
  }

  async function handleConfirmarImportacao() {
    try {
      const response = await importacaoService.confirmarImportacaoConcorrentes(dataJson);

      setResponseConfirmarImportacao(response);
      if (response.length > 0) {
        setOpenDialog(true);
        setBtnEnvioImportacao(false)
      }
    } catch (error) {
      toast.error('Erro confirmar importação.');
    }

    setTotalList(dataJson)
    setFile(null);
    setFileName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  function numberIsInvalid() {
    const apenasInvalidos = dataJson.filter(item => !item.isValid);
    return apenasInvalidos.length
  }

  function numberIsValid() {
    const apenasValidos = dataJson.filter(item => item.isValid);
    return apenasValidos.length
  }

  return (
    <Stack>
      {dataJson.length > 0 ? (
        <Stack gap={2}>
          <Card>
            <Stack
              direction='row'
              justifyContent="space-between"
              width='100%' gap={2}
            >
              <Stack>
                <strong>Resultado da Importação:</strong>
                <strong>Total: {dataJson.length}</strong>
                <strong>Importação Ok: {numberIsValid()}</strong>
                <strong>Erros de importação: {numberIsInvalid()}</strong>
              </Stack>
              <Stack
                direction='row'
                justifyContent='end'
                alignItems='end'
                gap={2}
              >
                {btnEnvioImportacao && (
                  <Button
                    disabled={!confirmarImportacao}
                    variant='contained'
                    color='primary'
                    onClick={handleConfirmarImportacao}
                  >
                    Confirmar Importação
                  </Button>
                )}
                <Button
                  variant='outlined'
                  color='primary'
                  onClick={() => clearList()}
                >
                  Voltar
                </Button>
              </Stack>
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
                loading={false}
                page={currentPage}
                minHeight={height}
                width={width}
              />
            )}
          </AutoSizer>
        </Stack>
      ) : (
        <Stack alignItems="center">
          <input
            ref={fileInputRef}
            type="file"
            style={{ display: 'none' }}
            onChange={handleFileChange}
            id="upload-button-file"
            accept=".txt,.csv"
          />

          <label htmlFor="upload-button-file" style={{ cursor: 'pointer' }}>
            <Box
              sx={{
                bgcolor: '#e0e0e0',
                border: '1px solid #888',
                borderRadius: '8px',
                p: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                width: '100%',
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

              <Typography variant="body2" sx={{ color: '#333', fontWeight: 500 }}>
                {fileName || 'Nenhum arquivo selecionado'}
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
      {showDialog()}
    </Stack>

  );
}
