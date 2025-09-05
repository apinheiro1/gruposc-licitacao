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
import { FaCircle } from 'react-icons/fa';
import { RiAddFill } from 'react-icons/ri';
import {
  PropostaApiList,
  ChecklistFilterForm,
  ChecklistTypesUtils,
} from '../types/PropostaTypes';
import { PropostaStatus, PropostaStatusItem } from '../constants/PropostaConstants';
import ProdutoService from '../services/ProdutoService';
import ModalidadeService from '../services/ModalidadeService';
import AnalistaService from '../services/AnalistaService';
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

const STATUS_PROCESSO = Object.values(PropostaStatus).reduce((acc, item) => {
  acc[item.value] = item.label;
  return acc;
}, {});

const STATUS_PPOPOSTA_ITEM = Object.values(PropostaStatusItem).reduce((acc, item) => {
  acc[item.value] = item.label;
  return acc;
}, {});

const defaultFilters: Partial<ChecklistFilterForm> = {
  propostaId: '',
  edital: '',
  modalidade: [],
  analistasResponsaveis: [],
  dataSessaoInicio: dayjs().subtract(1, 'month').format('YYYY-MM-DD'),
  dataSessaoFim: dayjs().format('YYYY-MM-DD'),
  orgaoRazaoSocial: '',
  processo: '',
  statusItens: [],
  statusProcesso: [],
  orgaoCnpj: '',
  orgaoUf : [],
  produto: [],
  fabricante: [],  
  checkListOrigem:''
};

export function PropostaList() {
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
        data.map((item) => ({
          label: `${item.itemDescricao} (${item.itemId})`,
          value: item.itemId
        }))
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

  const { data: analistas } = useQuery<SelectOptionType[]>({
    queryKey: ['analistas'],
    queryFn: () =>
      AnalistaService.list().then((data) =>
        data.map((item) => ({
          label: item.nome,
          value: item.nome,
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
    const columns: AgColDef<PropostaApiList>[] = [

      { field: 'propostaId', headerName: 'Cód. Proposta', minWidth: 140, },
      {
        field: 'dataSessao',
        headerName: 'Data Sessão',
        minWidth: 140,
        cellRenderer: ({ data: row }) =>
          row?.dataSessao ? dayjs(row.dataSessao).format('DD/MM/YYYY') : ''
      },
      {
        field: 'dataRetomada',
        minWidth: 140,
        headerName: 'Data Retomada',
        cellRenderer: ({ data: row }) =>
          row?.dataRetomada ? dayjs(row.dataRetomada).format('DD/MM/YYYY') : ''
      },
      {
        field: 'dataAdjudicacao',
        minWidth: 140,
        headerName: 'Data Adjudicação',
        cellRenderer: ({ data: row }) =>
          row?.dataAdjudicacao ? dayjs(row.dataAdjudicacao).format('DD/MM/YYYY') : ''
      },
      {
        field: 'dataHomologacao',
        minWidth: 140,
        headerName: 'Data Homolog',
        cellRenderer: ({ data: row }) =>
          row?.dataHomologacao ? dayjs(row.dataHomologacao).format('DD/MM/YYYY') : ''
      },
      {
        field: 'dataLiberacaoContrato',
        headerName: 'Data Liber. Contrato',
        minWidth: 160,
        cellRenderer: ({ data: row }) =>
          row?.dataLiberacaoContrato
            ? dayjs(row.dataLiberacaoContrato).format('DD/MM/YYYY')
            : ''
      },

      {
        field: 'statusProcesso',
        headerName: 'status',
        minWidth: 140,
        cellRenderer: ({ data: row }) => {
          const label = STATUS_PROCESSO[row.statusProcesso];
          let icon;

          if (row.statusProcesso === PropostaStatus.pen.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.npa.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.cad.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.ses.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.pre.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.sus.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.aad.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.adp.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.adj.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.aho.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.hop.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.hom.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.pco.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.rev.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.statusProcesso === PropostaStatus.per.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }

          return (
            <Chip icon={icon} label={label} size='small' variant='outlined' />
          );
        },
      },
      {
        field: 'checkListOrigem',
        headerName: 'Cod. Checklist',
        minWidth: 140
      },
      { field: 'orgaoRazaoSocial', headerName: 'Cliente', minWidth: 140 },
      { field: 'orgaoUf', headerName: 'UF' },
      { field: 'edital', headerName: 'Edital' },
      { field: 'lojaDescr', headerName: 'Loja' },
      {
        field: 'propostaId',
        headerName: 'Actions',
        width: 120,
        cellRenderer: ({ data: row }): React.JSX.Element => (
          <Stack direction='row' gap='4px'>
            <Link to={`/proposta/${row.propostaId}/edit`}>
              <IconButton>
                <PiPencilSimple />
              </IconButton>
            </Link>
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
            label='Código Proposta:'
            name='propostaId'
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
            label='Código CheckList Origem'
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
          <AutocompleteControl
            control={control}
            label='Status Processo'
            name='statusProcesso'
            getOptionLabel={(option) => {
              if (option == null) return '';
              if (typeof option === 'string') return option;
              return option.label || '';
            }}
            isOptionEqualToValue={(option, value) => option.value === value.value}
            options={Object.values(PropostaStatus)}
            multiple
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
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label='UF Cliente'
            name='orgaoUf'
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
          <InputControl
            control={control}
            label='Edital'
            name='edital'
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
            label='Processo'
            name='statusProcesso'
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
            label='Modalidade'
            name='modalidadeId'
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
          <AutocompleteControl
            control={control}
            label='Analista Responsável'
            name='analistasResponsaveis'
            multiple
            options={analistas}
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
            name='itensId'
            multiple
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
            label='Fabricantes'
            name='fabricante'
            multiple
            options={fabricantes}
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
            label='Status do Item'
            name='statusItens'
            multiple
            options={Object.values(PropostaStatusItem)}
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
            label='Código Proposta'
            name='propostaId'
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
        response = await ChecklistService.gerarExcel({
          ...filtros,
        });
      }

      downloadBlobFile(
        response as BlobPart,
        'SelecaoPropostas.xlsx',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
    } catch (e) {
      console.error('Erro ao exportar:', e);
    }
  }

  function ButtonsRelatoriosExcel() {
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
      </>
    )
  }
  function renderHeaderButtons() {
    return (
      <>
        <Link to='/proposta/novo'>
          <Button variant='contained' color='primary' startIcon={<RiAddFill />}>
            Nova Proposta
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
        additionalButtonsLeft={[ButtonsRelatoriosExcel()]}
        headerButtons={renderHeaderButtons()}
        allFilters={renderAllFilters()}
        singleFilter={renderSingleFilter()}
      />
      <Stack flexGrow={1}>
        <AutoSizer>
          {({ height, width }) => (
            <AgTable<PropostaApiList>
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
              localeText={{ noRowsToShow: 'Nenhum registro encontrado' }}
            />
          )}
        </AutoSizer>
      </Stack>
    </Stack>
  );
}
