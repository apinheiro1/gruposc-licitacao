import useDispatchRouteChangeEvent from '@/hooks/useDispatchRouteChangeEvent'
import { Grid2 as Grid, IconButton } from '@mui/material'
import { Stack } from '@mui/system'
import { useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'
import {
  AgColDef,
  AgTable,
  AsyncAutocompleteControl,
  AsyncAutocompleteRef,
  AutocompleteControl,
  Button,
  CardFilter,
  InputControl,
  SelectControl,
  SelectOptionType,
} from 'gruposc-ui'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2'
import { PiDownloadSimple } from 'react-icons/pi'
import { RiAddFill } from 'react-icons/ri'
import { Link, useNavigate } from 'react-router'
import AutoSizer from 'react-virtualized-auto-sizer'
import {
  EmpenhoStatus,
  FinanceiroStatus,
} from '../../constants/EmpenhoConstants'
import EmpenhosService from '../../services/EmpenhosService'
import FabricanteService from '../../services/FabricanteService'
import FilialService from '../../services/FilialService'
import ModalidadesService from '../../services/ModalidadesService'
import RepresentanteService from '../../services/RepresentanteService'
import UfsFaturamentoService from '../../services/UfsFaturamentoService'
import { EmpenhoApiList, EmpenhoFilterForm, EmpenhoTypesUtils } from '../../types/EmpenhoTypes'
import { FabricanteApiList } from '../../types/FabricanteTypes'
import { RepresentanteApiList } from '../../types/RepresentanteTypes'
import { OcEmpenho } from './OcEmpenho'
import { ProdutosApiList } from '../../types/ProdutosTypes'
import ProdutosService from '../../services/ProdutosService'
import { ModalidadesApiList } from '../../types/ModalidadesTypes'
import { roleConstants, useRolePermissions } from '@gruposc/auth'

const STATUS_EMPENHO = Object.values(EmpenhoStatus);
const STATUS_FINANCEIRO = Object.values(FinanceiroStatus);

const defaultFilters: Partial<EmpenhoFilterForm> = {
  dataInicio: dayjs().subtract(1, "month").format('YYYY-MM-DD'),
  dataFim: dayjs().format('YYYY-MM-DD'),
  contratoLicitacaoId: '',
  empenhoCodigoId: '',
  empenhoStatusId: null,
  empenhoSituacao: null,
  estabelecimentoId: null,
  ufsFaturamento: null,
  empenhoOCNumero: '',
  clienteIdsERP: '',
  clienteRazaoSocial: '',
  clienteCNPJ: '',
  fabricanteId: null,
  itemId: null,
  representanteId: null,
  modalidadeId: null,
  usuarioId: '',
};

const emptyFilters: Partial<EmpenhoFilterForm> = {
  ...defaultFilters,
  dataInicio: '',
  dataFim: '',
};

const componentRoles = {
  editar:
    roleConstants.licitacao.empenho
      .ocx_vendas_licitacoes_empenhos_editar,
  criar:
    roleConstants.licitacao.empenho
      .ocx_vendas_licitacoes_empenhos_criar,
  exportar:
    roleConstants.licitacao.empenho
      .ocx_vendas_licitacoes_empenhos_exportar,
} as const;

export function EmpenhoDeLicitacaoList() {
  useDispatchRouteChangeEvent({ data: { title: 'Empenhos' } });

  const { permissions } = useRolePermissions(componentRoles);

  const navigate = useNavigate();

  const [data, setData] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [count, setCount] = useState(0);
  const [ocIndex, setOcIndex] = useState(-1);
  const pageSize = 50;

  const { control, handleSubmit, reset, watch } = useForm<EmpenhoFilterForm>({
    defaultValues: defaultFilters,
  });

  const [filters, setFilters] = useState<Partial<EmpenhoFilterForm>>(defaultFilters);

  const filialRef = useRef<AsyncAutocompleteRef>(null);
  const modalidadeRef = useRef<AsyncAutocompleteRef>(null);
  const laboratorioRef = useRef<AsyncAutocompleteRef>(null);
  const produtoRef = useRef<AsyncAutocompleteRef>(null);
  const representanteRef = useRef<AsyncAutocompleteRef>(null);

  const { data: ufsFaturamento } = useQuery({
    queryKey: ['ufsFaturamento'],
    queryFn: () =>
      UfsFaturamentoService.list().then((data) =>
        data.map((item) => ({
          label: item.estadoNome,
          value: item.ufId,
        }))
      ),
  });

  const { data: filiais } = useQuery<SelectOptionType[]>({
    queryKey: ['filiais'],
    queryFn: () =>
      FilialService.list().then((data) =>
        data.map((item) => {
          const id = String(item.estabelecimentoId).padStart(2, '0');
          return {
            label: `${id} - ${item.estabelecimentoRazaoSocial}`,
            value: item.estabelecimentoId,
          };
        })
      ),
  });

  function fetchRepresentantes(query: string, page: number) {
    return RepresentanteService.list({
      nome: query,
      pageNumber: page,
      pageSize: 50,
    }).then((response: any) => {
      return response.data ?? [];
    });
  }

  function fetchModalidades(query: string, page: number) {
    return ModalidadesService.list({
      modalidadeLicitacaoDescricao: query,
      pageNumber: page,
      pageSize: 50,
    }).then((response: any) => {
      return response.data ?? [];
    });
  }

  function fetchLaboratorios(query: string, page: number) {
    return FabricanteService.list({
      nome: query,
      pageNumber: page,
      pageSize: 50,
    }).then((response: any) => {
      return response.data ?? [];
    });
  }

  function fetchProdutos(query: string, page: number) {
    return ProdutosService.list({
      produto: query,
      pageNumber: page,
      pageSize: 50,
    }).then((response: any) => {
      return response?.data ?? [];
    })
  }

  useEffect(() => {
    setCount(0);
    handleGetData(1);
  }, [filters]);

  function removeCnpjMask(cnpj: string): string {
    return cnpj.replace(/\D/g, '');
  }

  async function handleGetData(page: number) {
    setLoadingData(true);

    try {
      filters.clienteCNPJ = removeCnpjMask(filters.clienteCNPJ);
      const response = await EmpenhosService.list(
        EmpenhoTypesUtils.toApiFilter(filters, {
          pageNumber: page,
          pageSize,
        })
      );

      const { data: rows, hasNextPage } = response;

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
      setLoadingData(false);
    } catch (e) {
      setData([]);
      setLoadingData(false);
    }
  }

  function handleCloseOc() {
    setOcIndex(-1);
  }

  function getTableColumns() {
    const columns: AgColDef<EmpenhoApiList, any>[] = [
      {
        field: 'contratoLicitacaoId',
        headerName: 'Contrato/Licitação',
        minWidth: 200,
      },
      {
        field: 'empenhoDocumento',
        headerName: 'Empenho/Documento',
        minWidth: 200,
      },
      {
        field: 'clienteCNPJFaturamento',
        headerName: 'CNPJ de faturamento',
        minWidth: 200,
        cellRenderer: ({ value }: { value: string }) => {
          if (!value) return '';
          return value.replace(
            /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
            '$1.$2.$3/$4-$5'
          );
        },
      },
      { field: 'clienteRazaoSocialFaturamento', headerName: 'Razão Social faturamento', minWidth: 200 },
      { field: 'ufFaturamento', headerName: 'UF faturamento', minWidth: 200 },
      { field: 'filial', headerName: 'Filial', minWidth: 200 },
      {
        field: 'statusEmpenho',
        headerName: 'Status do empenho',
        minWidth: 200,
      },
      {
        field: 'statusFinanceiro',
        headerName: 'Status financeiro',
        minWidth: 200,
      },
      {
        field: 'empenhoData',
        headerName: 'Data do empenho',
        minWidth: 200,
        cellRenderer: ({ data: row }) =>
          dayjs(row.empenhoData).format('DD/MM/YYYY'),
      },
      {
        field: 'empenhoDataEmissao',
        headerName: 'Data de lançamento',
        minWidth: 200,
        cellRenderer: ({ data: row }) =>
          dayjs(row.empenhoData).format('DD/MM/YYYY'),
      },
      {
        field: 'empenhoDataLimiteEntrega',
        headerName: 'Data limite entrega',
        minWidth: 200,
        cellRenderer: ({ data: row }) =>
          dayjs(row.empenhoData).format('DD/MM/YYYY'),
      },
      { field: 'emissor', headerName: 'Emissor', minWidth: 200 },
      {
        field: 'ordemCompraNumero',
        headerName: 'OC',
        cellRenderer: ({ data: row, node: { rowIndex } }): React.JSX.Element | null => {
          if (
            permissions.editar
          ) {
            return (
              <Stack
                direction="row"
                gap="4px"
                justifyContent="center"
                alignItems="center"
              >
                <IconButton>
                  <HiOutlineMagnifyingGlass onClick={() => setOcIndex(rowIndex)} />
                </IconButton>
              </Stack>
            );
          }

          return null;
        },
      },
      {
        field: 'ordemCompraNumero',
        headerName: '',
        cellRenderer: ({ data: row }): React.JSX.Element | null => {
          if (
            permissions.editar
          ) {
            return (
              <Stack
                direction="row"
                gap="4px"
                justifyContent="center"
                alignItems="center"
              >
                <IconButton onClick={() => handleEdit(row)}>
                  <HiOutlineMagnifyingGlass />
                </IconButton>
              </Stack>
            );
          }

          return null;
        },
      },
    ];

    return columns;
  }

  const handleEdit = (dataEmpenhoList) => {
    navigate(`/empenho/edit`, {
      state: { dataEmpenhoList },
    });
  };

  function handleClear() {
    reset({ ...emptyFilters });
    setFilters(emptyFilters);
    filialRef.current?.cleanInput();
    modalidadeRef.current?.cleanInput();
    filialRef.current?.cleanInput();
    modalidadeRef.current?.cleanInput();
    laboratorioRef.current?.cleanInput();
    produtoRef.current?.cleanInput();
    representanteRef.current?.cleanInput();
  }

  function handleSearch(data: EmpenhoFilterForm) {
    setFilters(data);
  }

  function renderSingleFilter() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap='wrap'>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Data de lançamento de'
            name='dataInicio'
            type='date'
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='até'
            name='dataFim'
            type='date'
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Contrato'
            name='contratoLicitacaoId'
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Empenho'
            name='empenhoCodigoId'
          />
        </Grid>
      </Grid>
    );
  }

  function renderAllFilters() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap='wrap'>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Data de lançamento de'
            name='dataInicio'
            type='date'
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='até'
            name='dataFim'
            type='date'
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Contrato'
            name='contratoLicitacaoId'
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Empenho'
            name='empenhoCodigoId'
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label='Status do empenho'
            name='empenhoStatusId'
            options={STATUS_EMPENHO}
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label='Status financeiro'
            name='empenhoSituacao'
            options={STATUS_FINANCEIRO}
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label='Filial'
            name='estabelecimentoId'
            options={filiais}
            ref={filialRef}
          />
        </Grid>

        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label='UF Faturamento'
            name='ufsFaturamento'
            options={ufsFaturamento}
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl control={control} label='OC' name='empenhoOCNumero' />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='ID ERP Cliente'
            name='clienteIdsERP'
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Razão Social'
            name='clienteRazaoSocial'
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='CNPJ de Faturamento'
            name='clienteCNPJ'
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <AsyncAutocompleteControl
            control={control}
            label='Laboratório'
            name='fabricanteId'
            fetchOptions={fetchLaboratorios}
            getOptionLabel={(opt: FabricanteApiList) => opt.fabricanteNome}
            getOptionKey={(opt: FabricanteApiList) => opt.fabricanteId}
            ref={laboratorioRef}
            paginated
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <AsyncAutocompleteControl
            control={control}
            label='Produto'
            name='itemId'
            fetchOptions={fetchProdutos}
            getOptionLabel={(opt: ProdutosApiList) => `${opt.itemId} - ${opt.itemDescricao}`}
            getOptionKey={(opt: ProdutosApiList) => opt?.itemId ?? ''}
            ref={produtoRef}
            paginated
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <AsyncAutocompleteControl
            control={control}
            label='Representante'
            name='representanteId'
            fetchOptions={fetchRepresentantes}
            getOptionLabel={(opt: RepresentanteApiList) =>
              opt.representanteNome
            }
            getOptionKey={(opt: RepresentanteApiList) => opt.representanteId}
            ref={representanteRef}
            paginated
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <AsyncAutocompleteControl
            control={control}
            label='Modalidade'
            name='modalidadeId'
            fetchOptions={fetchModalidades}
            getOptionLabel={(opt: ModalidadesApiList) => opt.modalidadeLicitacaoDescricao}
            getOptionKey={(opt: ModalidadesApiList) => opt.modalidadeLicitacaoId}
            ref={modalidadeRef}
            paginated
          />
        </Grid>
      </Grid>
    );
  }

  function renderHeaderButtons() {
    return (
      <>
        <Button
          variant='contained'
          color='secondary'
          startIcon={<PiDownloadSimple />}
          onClick={handleSubmit(EmpenhosService.export)}
        >
          Exportar
        </Button>
        <Link to='/empenho/novo'>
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
        singleFilter={renderSingleFilter()}
        allFilters={renderAllFilters()}
      />

      <Stack flexGrow={1}>
        <AutoSizer>
          {({ height, width }) => (
            <AgTable<EmpenhoApiList>
              columnDefs={getTableColumns()}
              rowData={data}
              totalCount={count}
              paginationType='infinite'
              onGetData={handleGetData}
              pageSize={pageSize}
              loading={loadingData}
              page={currentPage}
              autoFireFirstTime={false}
              height={height}
              width={width}
              minHeight={height}
              overlayNoRowsTemplate='Nenhum arquivo encontrado'
            />
          )}
        </AutoSizer>

        <OcEmpenho item={data[ocIndex]} onClose={handleCloseOc} />
      </Stack>
    </Stack>
  );
}
