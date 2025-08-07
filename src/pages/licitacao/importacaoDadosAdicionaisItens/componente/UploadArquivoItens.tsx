import { useRef, useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { AgTable, Button, FileUploader, FileWithPath } from 'gruposc-ui';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import { toast } from 'react-toastify';

interface UploadArquivoItensProps {
  onUploadSuccess?: () => void;
  endpoint?: string;
}

export function UploadArquivoItens({ onUploadSuccess, endpoint = '/api/upload-itens' }: UploadArquivoItensProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('');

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

  async function submitFileUpload() {
    if (!file) {
      toast.warning('Nenhum arquivo selecionado');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      // Substitua por sua chamada real
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Erro no envio');

      toast.success('Arquivo enviado com sucesso!');
      onUploadSuccess?.();
      setFile(null);
      setFileName('');
    } catch (error) {
      toast.error('Erro ao enviar arquivo.');
      console.error(error);
    }
  }

  function onUpload(files: FileWithPath[]) {
    console.log('files', files)
   }

  // function secondaryContent() {
  //   return (
  //     <Stack direction="column" gap={1}>
  //       <AgTable<any>
  //         paginationType="infinite"
  //         rowData={[]}
  //         columnDefs={UploadArquivoItensTable.columns as any}
  //       />
  //     </Stack>
  //   );
  // }

  
  return (
    <Stack alignItems="center">
            {/* <FileUploader
        accept={{
          "text/csv": [".csv"],
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
            ".xlsx",
          ],
          "application/vnd.ms-excel": [".xls"],
        }}
        onUpload={onUpload}
        secondaryContent={secondaryContent()}
        showSecondaryContent={false}
      />
       */}
      
      {/* <input
        ref={fileInputRef}
        type="file"
        style={{ display: 'none' }}
        onChange={handleFileChange}
        id="upload-button-file"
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
      </Button> */}
    </Stack>
  );
}
