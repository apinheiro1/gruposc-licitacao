import { useRef, useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { Button } from 'gruposc-ui';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import { toast } from 'react-toastify';
import AutoSizer from 'react-virtualized-auto-sizer'
import {
    AgTable,
} from "gruposc-ui";

type LinhaArquivo = {
  id: number;
  nomeConcorrente: string;
  validacao: string;
  resultado: string;
};

interface UploadArquivoItensProps {
  onUploadSuccess?: (data: LinhaArquivo[]) => void;
}

export function UploadArquivoItens({ onUploadSuccess }: any) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('');
  const pageSize = 50;
  const [count, setCount] = useState(0);
  const [loadingData, setLoadingData] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataJson, setDataJson] = useState([]);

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

  function getTableColumns() {
        const columns = [
            { field: "id", headerName: "Linha" },
            { field: "nomeConcorrente", headerName: "Nome Concorrente" },
            { field: "validacao", headerName: "Validação" },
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
      const [nomeConcorrente, validacao, resultado] = line.split(';');
      return {
        id: index + 1,
        nomeConcorrente,
        validacao,
        resultado,
      };
    });

      console.log('Dados formatados:', formattedData);
      setDataJson(formattedData);
      setCount(formattedData.length);
      setLoadingData(false);
      toast.success('Arquivo processado com sucesso!');
      onUploadSuccess?.(formattedData);

      setFile(null);
      setFileName('');
    } catch (error) {
      toast.error('Erro ao processar o arquivo.');
      console.error(error);
    }
  }

  return (
    <Stack>
      {dataJson.length > 0 ? (
        <AgTable<any>
          columnDefs={getTableColumns()}
          rowData={dataJson}
          totalCount={dataJson.length}
          paginationType="infinite"
          pageSize={pageSize}
          loading={false}
          page={currentPage}
        />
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
