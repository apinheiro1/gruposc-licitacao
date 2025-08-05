import { Stack } from '@mui/system';
import {
  Button,
  CardFilter,
  InputControl,
  AutocompleteControl,
  SelectOptionType,
  AgColDef,
  AgTable,
} from 'gruposc-ui';
import AutoSizer from 'react-virtualized-auto-sizer';
import { useForm } from 'react-hook-form';
import { Chip, Grid2 as Grid, IconButton } from '@mui/material';
import { PiDownloadSimple, PiPencilSimple } from 'react-icons/pi';
import { RiAddFill } from 'react-icons/ri';
import { RouterLink } from '@/components';
import {
  ChecklistApiList,
  ChecklistFilterForm,
  ChecklistTypesUtils,
} from '../types/PropostaTypes';
import { ChecklistStatus } from '../constants/PropostaConstants';
import ProdutoService from '../services/ProdutoService';
import ModalidadeService from '../services/ModalidadeService';
import FabricanteService from '../services/FabricanteService';
import useDispatchRouteChangeEvent from '@/hooks/useDispatchRouteChangeEvent';
import ChecklistService from '../services/ChecklistService';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { Link } from 'react-router';
import { EstadosBrasil } from '@/globalTypes/EstadosDoBrasilConstants';
import RelatorioSimplificadoService from '../services/RelatoriosExcelService';
import { downloadBlobFile } from '@/utils/downloadBlobFile';
import { toast } from 'react-toastify'

const STATUS_CHECKLIST = Object.values(ChecklistStatus).reduce((acc, item) => {
  acc[item.value] = item.label;
  return acc;
}, {});

const defaultFilters: Partial<ChecklistFilterForm> = {
  propostaId: '',
  edital: '',
  modalidade: [],
  dataSessaoInicio: dayjs().subtract(3, 'month').format('YYYY-MM-DD'),
  dataSessaoFim: dayjs().format('YYYY-MM-DD'),
  orgaoRazaoSocial: '',
  processo: '',
  status: [],
  orgaoCnpj: '',
  uf: [],
  produto: null,
  fabricante: null,

};

export function PropostaNovoList() {
  useDispatchRouteChangeEvent({ data: { title: 'Propostas de Licitação' } });

  const { control, handleSubmit, reset } = useForm<ChecklistFilterForm>({
    defaultValues: defaultFilters,
  });

  const [filters, setFilters] =
    useState<Partial<ChecklistFilterForm>>(defaultFilters);

  const [currentPage, setCurrentPage] = useState(1);
  const [dataChecklist, setDataChecklist] = useState([]);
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
      const response = await ChecklistService.list(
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

  function getTableColumns() {
    const columns: AgColDef<ChecklistApiList>[] = [
      {
        field: 'checkListOrigem',
        headerName: 'Cod. Checklist',
        minWidth: 100
      },  
      {
        field: 'statusProcesso',
        headerName: 'statusProcesso'
      },
      { field: 'orgaoRazaoSocial', headerName: 'Cliente', minWidth: 150 },
      {
        field: 'dataSessao',
        headerName: 'Data Sessão',
        minWidth: 150,
        cellRenderer: ({ data: row }) =>
          dayjs(row.dataSessao).format('DD/MM/YYYY'),
      },

      {
        field: 'propostaId',
        headerName: 'Actions',
        width: 120,
        cellRenderer: ({ data: row }): React.JSX.Element => (
          <Stack direction='row' gap='4px'>            
              <IconButton>
                <PiPencilSimple />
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
            label='Data da Sessão'
            name='dataSessaoInicio'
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
            label='Até'
            name='dataSessaoFim'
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
            label='Código CheckList Origem:'
            name='checkListOrigem'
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
            name='orgaoRazaoSocial'
          />
        </Grid>

        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl control={control} label='Cliente/CNPJ' name='orgaoCnpj' />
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
            label='Data da Sessão'
            name='dataSessaoFim'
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
            name='dataSessaoFim'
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
            label='Código CheckList Origem:'
            name='checkListOrigem'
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
        response = await ChecklistService.list({
          ...filtros,
          exportarComo: 'Excel',
        });
      }

      downloadBlobFile(
        response.data,
        tipo === 'resumido'
          ? 'relatorio-proposta.xlsx'
          : 'relatorio-proposta.xlsx',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
    } catch (e) {
      console.error('Erro ao exportar:', e);
    }
  }

  function renderHeaderButtons() {
    return (
      <>
        <Button
          variant='contained'
          color='secondary'
          startIcon={<PiDownloadSimple />}
          onClick={() => handleExportarRelatorio('resumido')}
        >
          Exportar
        </Button>
        <Button
          component={RouterLink}
          href='/proposta'
          variant='outlined'
          color='primary'
        >
          Voltar
        </Button>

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
            />
          )}
        </AutoSizer>
      </Stack>
    </Stack>
  );
}
