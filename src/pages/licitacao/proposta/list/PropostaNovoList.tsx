import { Stack } from '@mui/system';
import {
  Button,
  CardFilter,
  InputControl,
  AutocompleteControl,
  SelectOptionType,
  AgColDef,
  AgTable,
  formatCurrency,
} from 'gruposc-ui';
import AutoSizer from 'react-virtualized-auto-sizer';
import { useForm } from 'react-hook-form';
import { Chip, Grid2 as Grid, IconButton } from '@mui/material';
import { PiDownloadSimple, PiPencilSimple } from 'react-icons/pi';
import { MdAddBox } from 'react-icons/md';
import { FaCircle } from 'react-icons/fa';
import { RouterLink } from '@/components';
import {
  PropostaApiList,
  PropostaNovoApiList,
  ChecklistFilterForm,
  PropostaTypesUtils,
} from '../types/PropostaTypes';
import { PropostaStatus } from '../constants/PropostaConstants';
import ProdutoService from '../services/ProdutoService';
import ModalidadeService from '../services/ModalidadeService';
import FabricanteService from '../services/FabricanteService';
import useDispatchRouteChangeEvent from '@/hooks/useDispatchRouteChangeEvent';
import PropostaService from '../services/PropostaService';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { Link } from 'react-router';
import { EstadosBrasil } from '@/globalTypes/EstadosDoBrasilConstants';
import RelatorioSimplificadoService from '../services/RelatoriosExcelService';
import { downloadBlobFile } from '@/utils/downloadBlobFile';
import { toast } from 'react-toastify'
import { ChecklistStatus } from '../constants/PropostaConstants';
import { PropostaGeradorForm } from '../form/PropostaGeradorForm';
import { roleConstants, useRolePermissions } from '@gruposc/auth';
const STATUS_CHECKLIST_STATUS = Object.values(ChecklistStatus).reduce((acc, item) => {
  acc[item.value] = item.label;
  return acc;
}, {});

const defaultFilters: Partial<ChecklistFilterForm> = {
  checkListId: '',
  dataCriacaoDe: dayjs().subtract(3, 'month').format('YYYY-MM-DD'),
  dataCriacaoAte: dayjs().format('YYYY-MM-DD'),
  clienteNome: '',
  status: [],
  clienteCnpj: '',
};

const componentRoles = {
  visualizar:
    roleConstants.licitacao.pedido_vendas
      .ocx_vendas_licitacoes_pedido_vendas_visualizar,
  cancelar:
    roleConstants.licitacao.pedido_vendas
      .ocx_vendas_licitacoes_pedido_vendas_cancelar,
  cadastrar:
    roleConstants.licitacao.pedido_vendas
      .ocx_vendas_licitacoes_pedido_vendas_cadastrar,
  editar:
    roleConstants.licitacao.pedido_vendas
      .ocx_vendas_licitacoes_pedido_vendas_editar,
  exportar:
    roleConstants.licitacao.pedido_vendas
      .ocx_vendas_licitacoes_pedido_vendas_exportar,
} as const;

export function PropostaNovoList() {
  useDispatchRouteChangeEvent({ data: { title: 'Propostas de Licitação' } });

  const { permissions } = useRolePermissions(componentRoles);

  const { control, handleSubmit, reset } = useForm<ChecklistFilterForm>({
    defaultValues: defaultFilters,
  });

  const [filters, setFilters] =
    useState<Partial<ChecklistFilterForm>>(defaultFilters);

  const [currentPage, setCurrentPage] = useState(1);
  const [dataChecklist, setDataChecklist] = useState([]);
  const [count, setCount] = useState(0);
  const [loadingChecklist, setLoadingChecklist] = useState(true);
  const [openFormItem, setOpenFormItem] = useState(false);
  const [selectedItemId, setSelectedItem] = useState<string>(null);
  const pageSize = 50;

  useEffect(() => {
    handleGetData(1);
    setDataChecklist([]);
    setCount(0);
  }, [filters]);

  async function handleGetData(page: number) {
    setLoadingChecklist(true);

    try {
      const response = await PropostaService.listNovo(
        PropostaTypesUtils.toApiFilter(filters, {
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



  function getTableColumns() {
    const columns: AgColDef<PropostaNovoApiList>[] = [
      {
        field: 'checkListId',
        headerName: 'Cod. Checklist',
        minWidth: 140
      },
      {
        field: 'status',
        headerName: 'status',
        cellRenderer: ({ data: row }) => {
          const label = STATUS_CHECKLIST_STATUS[row.status];
          let icon;
          icon = (
            <FaCircle
              size={14}
              color="var(--mui-palette-neutral-800)"
              height="fill"
            />
          );

          return (
            <Chip icon={icon} label={label} size='small' variant='outlined' />
          );
        },
      },
      { field: 'clienteCNPJ', headerName: 'CNPJ', minWidth: 150 },
      { field: 'clienteId', headerName: 'COD.CLIENTE', minWidth: 150 },
      { field: 'razao', headerName: 'RAZÃO SOCIAL', minWidth: 200 },
      { field: 'uf', headerName: 'UF', minWidth: 80 },
      { field: 'icms', headerName: 'ICMS', minWidth: 80 },
      { field: 'totalTitulo', headerName: 'TOTAL TITULOS', minWidth: 200 },
      { field: 'responsCaptacao', headerName: 'Respons. Captação', minWidth: 200 },
      { field: "valorTotal", headerName: "Valor Total", minWidth: 200, cellRenderer: ({ data: row }) => formatCurrency(row.valorTotal) }, {
        field: 'dataCriacao',
        headerName: 'Data Lançamento',
        minWidth: 150,
        cellRenderer: ({ data: row }) =>
          dayjs(row.dataSessao).format('DD/MM/YYYY'),
      },
      {
        field: 'dtAbertura',
        headerName: 'Data Abertura',
        minWidth: 150,
        cellRenderer: ({ data: row }) =>
          dayjs(row.dataSessao).format('DD/MM/YYYY'),
      },

      {
        field: 'propostaId',
        headerName: 'Actions',
        minWidth: 170,
        cellRenderer: ({ data: row }): React.JSX.Element | null => {
          if (row.status !== ChecklistStatus.lib.value) {
            return null;
          }

          return (
            <Stack
              direction="row"
              justifyContent="flex-start"
              sx={{
                fontSize: 12,
                cursor: "default",
              }}
            >
              <Button variant="outlined" color="primary" onClick={() => handleNewItem(row.checkListId)}>
                Gerar Proposta
              </Button>
            </Stack>
          );
        }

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

  function handleNewItem(checkListId: string) {
    if (checkListId) {
      setSelectedItem(checkListId);
      setOpenFormItem(true);

      setDataChecklist(prev =>
        prev.map(item =>
          item.checkListId === checkListId
            ? { ...item, status: ChecklistStatus.pro.value }
            : item
        )
      );
    }
  }

  const handleCloseModal = () => {
    setOpenFormItem(false);
    setSelectedItem(null);
  };

  const handleSaveItem = (
    checkListId: string,
  ) => {
    handleCloseModal();
  };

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
            label='Data Criação de'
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
            label='Até'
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
            label='Código CheckList Origem:'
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
          <InputControl control={control} label='Cliente/CNPJ' name='clienteCnpj' />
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
            name='clienteNome'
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
            options={Object.values(ChecklistStatus)}
            getOptionLabel={(option) => {
              if (option == null) return '';
              if (typeof option === 'string') return option;
              return option.label || '';
            }}
            isOptionEqualToValue={(option, value) => option.value === value.value}
            multiple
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
            label='Data Criação de'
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
            label='Código CheckList Origem:'
            name='checkListId'
          />
        </Grid>
      </Grid>
    );
  }

  async function handleExportarRelatorio() {
    const filtros = PropostaTypesUtils.toApiFilter(filters);
    try {
      let response;

      response = await PropostaService.gerarExcelchecklist({
        ...filtros,
        exportarComo: 'Excel',
      });

      downloadBlobFile(
        response as BlobPart,
        'SelecaoCheckList.xlsx',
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
          onClick={() => handleExportarRelatorio()}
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
    <>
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
              <AgTable<PropostaNovoApiList>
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
                localeText={{ noRowsToShow: 'Nenhum registro encontrado' }}
              />
            )}
          </AutoSizer>
        </Stack>
      </Stack>
      <PropostaGeradorForm open={openFormItem} item={selectedItemId} onSave={handleSaveItem} onClose={handleCloseModal} />
    </>
  );
}
