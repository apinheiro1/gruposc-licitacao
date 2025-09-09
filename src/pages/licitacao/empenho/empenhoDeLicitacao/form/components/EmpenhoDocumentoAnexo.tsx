import { downloadBlobFile } from '@/utils/downloadBlobFile'
import UploadFileIcon from '@mui/icons-material/UploadFile'
import {
  IconButton,
  InputLabel,
  Stack,
  TextField,
  Tooltip,
} from '@mui/material'
import { Box, Grid } from '@mui/system'
import dayjs from 'dayjs'
import { AgColDef, AgTable, Button, Modal } from 'gruposc-ui'
import { useEffect, useRef, useState } from 'react'
import { BsFillCloudDownloadFill, BsTrashFill } from 'react-icons/bs'
import { toast } from 'react-toastify'
import AutoSizer from 'react-virtualized-auto-sizer'
import EmpenhosService from '../../../services/EmpenhosService'
import { EmpenhoHistoricoItem } from '../../../types/EmpenhoHistoricoItemTypes'

interface EmpenhoDocumentoAnexoProps {
  open: boolean;
  item: EmpenhoHistoricoItem | null;
  onClose: () => void;
  anexos: any[];
  onAdicionarAnexo: (anexo: any) => void;
  onRemoverAnexo: (id: number) => void;
}

export function EmpenhoDocumentoAnexo({
  open,
  item,
  onClose,
  anexos,
  onAdicionarAnexo,
  onRemoverAnexo,
}: EmpenhoDocumentoAnexoProps) {
  const pageSize = 50;
  const [fileName, setFileName] = useState('');
  const [observations, setObservations] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [count, setCount] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setFileName('');
      setObservations('');
      handleGetData(1)
      setFile(null);
    }
  }, [open]);

function handleAttach() {
  if (!file && !fileName) {
    toast.error('Informe o arquivo a ser anexado!');
    return;
  }

    if (!observations.trim()) {
    toast.error('Informe o motivo de aprovação em observações.');
    return;
  }


  const finalName = (fileName || file?.name || '').trim();
  const dot = finalName.lastIndexOf('.');
  const extFromName =
    dot > 0 && dot < finalName.length - 1 ? finalName.slice(dot + 1) : '';
  const ext = (extFromName || (file?.name?.split('.').pop() ?? '')).replace(/^\./, '');

  const newItem = {
    id: Date.now(),
    dataCriacao: new Date(),
    empenhoDoctoNomeArquivo: finalName,
    empenhoDoctoExtensao:ext,
    preview: file ? URL.createObjectURL(file) : undefined,
    file: file ?? null,
    empenhoDoctObservacoes: observations.trim(),
  };
  onAdicionarAnexo(newItem);

  setFile(null);
  setFileName('');
  if (fileInputRef.current) fileInputRef.current.value = '';
}

  function handleClear() {
    setFile(null);
    setFileName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  async function handleGetData(page: number) {
    try {
      const response = await EmpenhosService.carregaDadosAnexoContrato({
        contratoLicitacaoId: item.contratoLicitacaoId,
        clienteId: item.clienteId,
        estabelecimentoId: item.estabelecimentoId,
        contratoLicitacaoSeq: item.contratoLicitacaoSeq,
      });
      const { data: rows, hasNextPage } = response;

      console.log('response carregaDadosAnexoContrato EmpenhoDocumentoAnexo:', response)

      let newData = [...rows];

      if (page > currentPage) {
        newData = [...data, ...newData];
      }

      let newCount = 0;

      if (hasNextPage) {
        const rowWithFullPages = pageSize * page;
        newCount = rowWithFullPages + 1;
      } else {
        if (page <= 1) {
          newCount = rows.length;
        } else {
          const fullPages = page - 1;
          const rowWithFullPages = fullPages * pageSize;
          newCount = rowWithFullPages + rows.length;
        }
      }

      setCurrentPage(page);
      setData(newData);
      setCount(newCount);
    } catch (e) {
      console.log('erro handleGetData', e);
    }
  }

  function handleDownloadFile(id: number) {
    const item = anexos.find((d) => d.id === id);
    if (item && item.file)
      downloadBlobFile(item.file, item.nome, item.file.type);
  }

  function handleSave() {
    if (observations === '') {
      toast.error('Informe o motivo de aprovação!');
      return;
    }
    handleClose();
  }

  function handleClose() {
    onClose?.();
  }

  function handleDeleteFile(id: number) {
    onRemoverAnexo(id);
  }

  function getTableColumns(): AgColDef<any>[] {
    return [
      {
        field: 'dataCriacao',
        headerName: 'DATA',
        cellRenderer: ({ data: row }) =>
          dayjs(row.dataCriacao).format('DD/MM/YYYY'),
      },
      {
        field: 'nome',
        headerName: 'NOME',
      },
      {
        field: 'empenhoDoctObservacoes',
        headerName: 'OBSERVAÇÕES',
        flex: 1,
        minWidth: 200,
        cellRenderer: ({ data: row }) => row.empenhoDoctObservacoes || '-',
      },
      {
        field: '',
        headerName: '',
        maxWidth: 150,
        minWidth: 150,
        cellRenderer: ({ data: row }) => (
          <Tooltip title='Baixar arquivo'>
            <IconButton
              onClick={() => handleDownloadFile(row.id)}
              sx={{
                transition: 'transform 0.2s ease-in-out',
                color: 'text.secondary',
                '&:hover': {
                  transform: 'scale(1.2)',
                  color: 'primary.main',
                },
              }}
            >
              <BsFillCloudDownloadFill size={25} />
            </IconButton>
          </Tooltip>
        ),
      },
      {
        field: 'id',
        headerName: '',
        maxWidth: 80,
        cellRenderer: ({ data: row }) => (
          <Tooltip title='Excluir'>
            <IconButton
              onClick={() => handleDeleteFile(row.id)}
              sx={{
                transition: 'transform 0.2s ease-in-out',
                color: 'text.secondary',
                '&:hover': {
                  transform: 'scale(1.2)',
                  color: 'primary.main',
                },
              }}
            >
              <BsTrashFill size={25} />
            </IconButton>
          </Tooltip>
        ),
      },
    ];
  }

  useEffect(() => {
    (window as any).__deleteRow = handleDeleteFile;
  }, []);

  function handleFileChange(e) {
    const f = e.target.files?.[0] || null;
    setFile(f);
    if (f) setFileName(f.name);
  }

  function renderInputFile() {
    return (
      <Stack gap='2px'>
        <InputLabel required>Arquivo</InputLabel>
        <input
          ref={fileInputRef}
          type='file'
          style={{ display: 'none' }}
          onChange={handleFileChange}
          id='upload-button-file'
        />

        <label htmlFor='upload-button-file'>
          <Button
            variant='outlined'
            component='span'
            startIcon={<UploadFileIcon />}
          >
            Selecionar Arquivo
          </Button>
        </label>
      </Stack>
    );
  }

  return (
    <Modal
      maxWidth='xl'
      fullWidth
      fullHeight
      title='Item divergente x Motivo aprovação'
      open={open}
      onClose={handleClose}
      actions={
        <Stack
          direction='row'
          spacing={1}
          justifyContent='flex-end'
          sx={{ p: 2, pt: 0 }}
        >
          <Box display='inline-flex'>
            <Button variant='outlined' onClick={handleClose}>
              Cancelar
            </Button>
          </Box>
          <Box display='inline-flex'>
            <Button variant='contained' onClick={handleSave}>
              Salvar
            </Button>
          </Box>
        </Stack>
      }
    >
      <Stack style={{ flexGrow: 1, height: '100%' }} gap='16px'>
        <Grid container columnSpacing={2} wrap='wrap'>
          <Grid
            size={{
              lg: 6,
              md: 6,
              xs: 6,
            }}
          >
            <TextField
              label='Nome Arquivo'
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid
            size={{
              lg: 6,
              md: 6,
              xs: 6,
            }}
          >
            <Stack direction='row' spacing={1}>
              {renderInputFile()}

              <Stack
                direction='row'
                spacing={1}
                marginTop='21px'
                justifyContent='center'
              >
                <Button variant='outlined' onClick={handleClear}>
                  Limpar
                </Button>
                <Button variant='contained' onClick={handleAttach}>
                  Anexar
                </Button>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        <Stack sx={{ flexGrow: 1 }}>
          <AutoSizer>
            {({ width, height }) => (
              <AgTable
                columnDefs={getTableColumns()}
                rowData={anexos}
                totalCount={count}
                paginationType='infinite'
                onGetData={handleGetData}
                pageSize={pageSize}
                page={currentPage}
                autoFireFirstTime={false}
                height={height}
                minHeight={height}
                width={width}
              />
            )}
          </AutoSizer>
        </Stack>

        <TextField
          label='Observações'
          value={observations}
          onChange={(e) => setObservations(e.target.value)}
          multiline
          rows={3}
        />
      </Stack>
    </Modal>
  );
}
