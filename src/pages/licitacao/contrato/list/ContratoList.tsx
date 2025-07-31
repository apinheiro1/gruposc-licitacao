import { Stack } from '@mui/system';
import {
  Button,
  CardFilter,
  InputControl,
  AutocompleteControl,
  SelectOptionType,
  AgColDef,
  AgTable,
  useDialogConfirm,
  DialogConfirm,
} from 'gruposc-ui';
import AutoSizer from 'react-virtualized-auto-sizer';
import { useForm } from 'react-hook-form';
import { Chip, Grid2 as Grid, IconButton } from '@mui/material';
import { PiDownloadSimple, PiPencilSimple } from 'react-icons/pi';
import { RiAddFill } from 'react-icons/ri';
import { MdDelete } from 'react-icons/md';
import { FaCircle } from 'react-icons/fa';

import {
  ChecklistApiList,
  ChecklistFilterForm,
  ChecklistTypesUtils,
} from '../types/ContratoTypes';
import { ChecklistStatus } from '../constants/ContratoConstants';
import ProdutoService from '../services/ProdutoService';
import ModalidadeService from '../services/ModalidadeService';
import FabricanteService from '../services/FabricanteService';
import useDispatchRouteChangeEvent from '@/hooks/useDispatchRouteChangeEvent';
import ChecklistService from '../services/ContratoService';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { Link } from 'react-router';
import { EstadosBrasil } from '@/globalTypes/EstadosDoBrasilConstants';
import RelatorioSimplificadoService from '../services/RelatoriosExcelService';
import { downloadBlobFile } from '@/utils/downloadBlobFile';

const STATUS_CHECKLIST = Object.values(ChecklistStatus).reduce((acc, item) => {
  acc[item.value] = item.label;
  return acc;
}, {});

const defaultFilters: Partial<ChecklistFilterForm> = {
  checkListId: '',
  edital: '',
  modalidade: [],
  dataCriacaoDe: dayjs().subtract(3, 'month').format('YYYY-MM-DD'),
  dataCriacaoAte: dayjs().format('YYYY-MM-DD'),
  respCaptacao: '',
  dataAberturaDe: '',
  dataAberturaAte: '',
  respProcessos: '',
  status: [],
  razaoSocial: '',
  cnpj: '',
  uf: [],
  produto: null,
  fabricante: null,
};

export function ContratoList() {
  useDispatchRouteChangeEvent({ data: { title: 'Contratos' } });

  const { control, handleSubmit, reset } = useForm<ChecklistFilterForm>({
    defaultValues: defaultFilters,
  });

  const [filters, setFilters] =
    useState<Partial<ChecklistFilterForm>>(defaultFilters);

  const [currentPage, setCurrentPage] = useState(1);
  const [dataChecklist, setDataChecklist] = useState<any[]>([]);
  const [count, setCount] = useState(0);
  const [loadingChecklist, setLoadingChecklist] = useState(true);
  const pageSize = 50;

  useEffect(() => {
    handleGetData(1);
    setDataChecklist([]);
    setCount(0);
  }, [filters]);

  async function handleGetData(page: number) {
    setLoadingChecklist(true);

    try {
      const response = await ChecklistService.listTimeline(
        ChecklistTypesUtils.toApiFilter(filters, {
          pageNumber: page,
          pageSize,
        })
      );

      const { data: rows, hasNextPage } = response;

      let newData = [...rows];

      if (page > currentPage) {
        newData = [...dataChecklist, ...newData];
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
      setDataChecklist(newData);
      setCount(newCount);
      setLoadingChecklist(false);
    } catch (e) {
      console.log('erro handleGetData', e);
    }
  }

  const { data: produtos } = useQuery<SelectOptionType[]>({
    queryKey: ['produtos'],
    queryFn: () =>
      ProdutoService.list().then((data) =>
        data.map((item) => ({ label: item.itemDescricao, value: item.itemId }))
      ),
  });

  const { data: modalidades } = useQuery<SelectOptionType[]>({
    queryKey: ['modalidades'],
    queryFn: () =>
      ModalidadeService.list().then((data) =>
        data.map((item) => ({
          label: item.modalidadeLicitacaoDescricao,
          value: item.modalidadeLicitacaoId,
        }))
      ),
  });

  const { data: fabricantes } = useQuery<SelectOptionType[]>({
    queryKey: ['fabricantes'],
    queryFn: () =>
      FabricanteService.list().then((data) =>
        data.map((item) => ({
          label: item.fabricanteNome,
          value: item.fabricanteId,
        }))
      ),
  });

  function handleRemoveItem(index: number) {
    dialog.handleOpen({
      index,
    });
  }

  const dialog = useDialogConfirm<{ index: number }>();

    const renderedDialogConfirmDelete = useMemo(() => {
      const description = 'Você tem certeza de que deseja excluir o item?';
      return (
        <DialogConfirm
          open={dialog.open}
          title='Excluir'
          description={description}
          buttonCancelText='Não'
          buttonConfirmText='Sim'
          buttonConfirmVariant='contained'
          onCancel={dialog.handleClose}
          onConfirm={() => handleOnConfirmDelete(dialog.data?.index)}
          maxWidth='xs'
        />
      );
    }, [dialog.open, handleOnConfirmDelete]);

  async function handleOnConfirmDelete(checkListId) {
    //const response = await ChecklistService.delete(checkListId);
    //console.log('response handleDelete:', response)
    setDataChecklist((prev) =>
      prev.filter((item) => item.checkListId !== checkListId)
    );
    dialog.handleClose();
  }

  function getTableColumns() {
    const columns: AgColDef<ChecklistApiList, any>[] = [
      { field: 'checkListId', headerName: 'Contrato Licitacao' },
      { field: 'clienteId', headerName: 'CD' },
      { field: 'razao', headerName: 'CPNJ', minWidth: 150 },
      { field: 'uf', headerName: 'Razao Social' },
      { field: 'icms', headerName: 'status' },
      { field: 'totalTitulo', headerName: 'Data Contrato' },
      { field: 'responsCaptacao', headerName: 'Data Lancamento', minWidth: 100 },
      { field: 'valorTotal', headerName: 'Usuario' },

      {
        field: 'checkListId',
        headerName: 'Actions',
        width: 120,
         cellRenderer: ({ data: row }): React.JSX.Element => (
          <Stack direction='row' gap='4px'>
            <Link to={`/checklist/${row.checkListId}/edit`}>
              <IconButton>
                <PiPencilSimple />
              </IconButton>
            </Link>
            <IconButton onClick={() => handleRemoveItem(row.checkListId)}>
              <MdDelete />
            </IconButton>
          </Stack>
        ),
      },
    ];

    return columns;
  }

  function handleClear() {
    reset({ ...defaultFilters });
    setFilters(defaultFilters);
  }

  function handleSearch(data: ChecklistFilterForm) {
    setFilters(data);
  }

  function renderAllFilters() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap='wrap'>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Data de lancamento'
            name='dataCriacaoDe'
            type='date'
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='até'
            name='dataCriacaoAte'
            type='date'
          />
        </Grid>

        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Licit. Lab:'
            name='checkListId'
          />
        </Grid>

        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Data de Vigência'
            name='edital'
             type='date'
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label='até'
            name='modalidade'
            multiple
            options={modalidades}
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Contrato/Licitação:'
            name='respCaptacao'
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Data de abertura de'
            name='dataAberturaDe'
            type='date'
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='até'
            name='dataAberturaAte'
            type='date'
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
                    label='Checklist Origem:'
            name='respProcessos'
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label='Status'
            name='status'
            multiple
            options={Object.values(ChecklistStatus)}
          />
        </Grid>

        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Cliente/Razão Social'
            name='razaoSocial'
          />
        </Grid>

        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl control={control} label='Cliente/CNPJ' name='cnpj' />
        </Grid>

        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label='UF'
            name='uf'
            multiple
            options={Object.values(EstadosBrasil)}
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label='Produto'
            name='produto'
            options={produtos}
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label='Fabricante'
            name='fabricante'
            options={fabricantes}
          />
        </Grid>
      </Grid>
    );
  }

  function renderSingleFilter() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap='wrap'>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Data de criação de'
            name='dataCriacaoDe'
            type='date'
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='até'
            name='dataCriacaoAte'
            type='date'
          />
        </Grid>

        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Contrato/Licitação:'
            name='checkListId'
          />
        </Grid>
      </Grid>
    );
  }

  async function handleExportarRelatorio(tipo: 'resumido' | 'detalhado') {
    const filtros = ChecklistTypesUtils.toApiFilter(filters);

    try {
      let response;

      if (tipo === 'detalhado') {
        response = await RelatorioSimplificadoService.excelSimplificado({
          ...filtros,
          exportarComo: 'Excel',
        });
      } else {
        response = await ChecklistService.listTimeline({
          ...filtros,
          exportarComo: 'Excel',
        });
      }

      downloadBlobFile(
        response.data,
        tipo === 'resumido'
          ? 'relatorio-resumido.xlsx'
          : 'relatorio-detalhado.xlsx',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
    } catch (e) {
      console.error('Erro ao exportar:', e);
    }
  }

  function renderHeaderButtons() {
    return (
      <>
        <Link to='/contrato/novo'>
          <Button variant='contained' color='primary' startIcon={<RiAddFill />}>
            Novo
          </Button>
        </Link>
      </>
    );
  }

  return (
    <Stack
      direction='column'
      flexGrow={1}
      flexBasis={0}
      gap={'14px'}
      height='100%'
    >
      <CardFilter
        title='Filtros'
        onClear={handleClear}
        onSearch={handleSubmit(handleSearch)}
        headerButtons={renderHeaderButtons()}
        allFilters={renderAllFilters()}
        singleFilter={renderSingleFilter()}
      />
      <Stack flexGrow={1}>
        <AutoSizer>
          {({ height, width }) => (
            <AgTable<ChecklistApiList>
              columnDefs={getTableColumns()}
              rowData={dataChecklist}
              totalCount={count}
              paginationType='infinite'
              onGetData={handleGetData}
              pageSize={pageSize}
              loading={loadingChecklist}
              page={currentPage}
              autoFireFirstTime={false}
              height={height}
              width={width}
              minHeight={height}
            />
          )}
        </AutoSizer>
      </Stack>
      {renderedDialogConfirmDelete}
    </Stack>
  );
}
