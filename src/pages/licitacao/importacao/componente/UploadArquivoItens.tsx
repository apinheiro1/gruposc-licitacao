import { useEffect, useRef, useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { Button, Card } from 'gruposc-ui';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import { toast } from 'react-toastify';
import { AgTable} from "gruposc-ui";
import importacaoService from "../services/ImportacaoService";

export function UploadArquivoItens({ onUploadSuccess }: any) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('');
  const pageSize = 50;
  const [count, setCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataJson, setDataJson] = useState([]);
  const [confirmarImportacao, setConfirmarImportacao] = useState(false);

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
    const temInvalido = dataJson.some(
      (item) => item.isValid === false || item.isValid === "false"
    );

    setConfirmarImportacao(!temInvalido);
  }, [dataJson]);

  function getTableColumns() {
        const columns = [
            { field: "id", headerName: "Linha",
              cellRenderer: (params) => {
                const { node: { rowIndex } } = params;
                return rowIndex + 1
              }
             },
            { field: "descricao", headerName: "Nome Concorrente" },
            { field: "isValid", headerName: "Validação", cellRenderer: ({data: row}) => row.isValid?  "Ok": "Não OK" },
            { field: "resultado", headerName: "Resultado" },
        ];

        return columns;
    }

  async function submitFileUpload() {
    if (!file) {
      toast.warning('Nenhum arquivo selecionado');
      return;
    }

    try {
      const text = await file.text();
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

      if(formattedData) {
        importacaoService.validarLote(formattedData)
            .then((response) => {

              if (formattedData.length == 0)
                return toast.error('Nenhum arquivo selecionado para envio!');

              //if (response.length > 0) return toast.error('Erro tentando importar arquivo: itens já inseridos no banco.');

              toast.success('Arquivo processado com sucesso!');
              setDataJson(response);
              setCount(formattedData.length);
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

  async function handleConfirmarImportacao() {
    importacaoService.confirmarImportacao(dataJson)
            .then((response) => {
              if (response.length > 0) {
                toast.success(
                  <div>
                    <div>Resultado da Importação:</div>
                    <div>Linhas no arquivo: {response.length}</div>
                    <div>Linhas importadas: {response.length}</div>
                    <div>Importação Ok: {response.length}</div>
                    <div>Erros de importação: 0</div>
                    <div>Inseridos: {response.length}</div>
                  </div>
                );
              }
            })
            .catch((error) => {
              toast.error('Erro confirmar importação.');
            });

    setDataJson([]);
    setFile(null);
    setFileName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }


  return (
    <Stack>
      {dataJson.length > 0 ? (
        <Stack>
          <Card>
              <Stack
                  direction='row'
                  justifyContent='end'
                  alignItems='center'
                  flexWrap='wrap'
                  gap={1}
                  width='100%'
              >
                  <Button disabled={!confirmarImportacao} variant='contained' color='primary' onClick={handleConfirmarImportacao}>
                      Confirmar Importação
                  </Button>
                  <Button
                      variant='outlined'
                      color='primary'
                      onClick={() => clearList()}
                  >
                      Voltar
                  </Button>
              </Stack>
          </Card>
          <AgTable
            columnDefs={getTableColumns()}
            rowData={dataJson}
            totalCount={dataJson.length}
            paginationType="infinite"
            pageSize={pageSize}
            loading={false}
            page={currentPage}
            />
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
    </Stack>

  );
}
