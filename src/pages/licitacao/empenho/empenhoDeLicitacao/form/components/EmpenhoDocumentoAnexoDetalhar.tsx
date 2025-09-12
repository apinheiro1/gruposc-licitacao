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

interface EmpenhoDocumentoDetalharAnexoProps {
  open: boolean;
  item: EmpenhoHistoricoItem | null;
  documentos?: any[];
  onClose: () => void;
  onSave?: (docs: any[]) => void;
}

export function EmpenhoDocumentoAnexoDetalhar({
  open,
  item,
  documentos = [],
  onClose,
  onSave,
}: EmpenhoDocumentoDetalharAnexoProps) {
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
      setData(documentos ?? []);
      setFileName('');
      setObservations('');
      setFile(null);
      // handleGetData(1)
    }
  }, [open, documentos]);

function handleAttach() {
    if (!file) {
      toast.error("Informe o arquivo a ser anexado!");
      return;
    }

    const newItem = {
      id: Date.now(),
      dataCriacao: new Date(),
      nome: fileName,
      preview: URL.createObjectURL(file),
      file: file,
    };

    setData((prev) => [...prev, newItem]);
    setFile(null);
    setFileName("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleClear() {
    setFile(null);
    setFileName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

async function handleGetData(page: number) {
  try {
    const response = await EmpenhosService.carregaDadosAnexoEmpenho({
      contratoLicitacaoId: item.contratoLicitacaoId,
      clienteId: item.clienteId,
      estabelecimentoId: item.estabelecimentoId,
      contratoLicitacaoSeq: item.contratoLicitacaoSeq,
      tipoPedidoId: Number(item.tipoPedidoId),
      empenhoCodigoId: item.empenhoCodigoId,
      clienteIdFaturamento: item.clienteIdFaturamento,
    });

    // 👇 transforma a resposta para o formato esperado
    const rows = (response.data ?? []).map((r: any) => ({
      id: r.id ?? Date.now(), // garante sempre um id
      dataCriacao: r.dataCriacao ? new Date(r.dataCriacao) : new Date(),
      nome: r.nome ?? "sem_nome",
      observacoes: r.observacoes ?? "",
      file: null, // anexos do servidor não têm file local
    }));

    const hasNextPage = response.hasNextPage ?? false;

    let newData = page > currentPage ? [...data, ...rows] : rows;

    let newCount = 0;
    if (hasNextPage) {
      newCount = pageSize * page + 1;
    } else {
      newCount = page <= 1 ? rows.length : (page - 1) * pageSize + rows.length;
    }

    setCurrentPage(page);
    setData(newData);
    setCount(newCount);
  } catch (e) {
    console.log('erro handleGetData', e);
  }
}


  function handleDownloadFile(id: number) {
    const item = data.find((d) => d.id === id);
    downloadBlobFile(item.file, item.nome, item.file.type);
  }

function handleSave() {
  if (observations.trim() === '') {
    toast.error('Informe o motivo de aprovação!');
    return;
  }

  const payload = data.map(d => ({
    id: d.id,
    nome: d.nome,
    observacoes: d.observacoes ?? observations,
    file: d.file,
    dataCriacao: d.dataCriacao,
  }));

  onSave?.(payload);

  handleClose();
}


  function handleClose() {
    onClose?.();
  }

  function handleDeleteFile(id: number) {
    setData((prev) => prev.filter((item) => item.id !== id));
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
        field: 'observacoes',
        headerName: 'OBSERVAÇÕES',
        flex: 1,
        minWidth: 200,
        cellRenderer: ({ data: row }) => row.observacoes || '-',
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
                onChange={(e) => {
    setFileName(e.target.value);

  
    setData(prev =>
      prev.map(d => d.id === file?.name ? { ...d, nome: e.target.value } : d)
    );
  }}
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
                rowData={data}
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
