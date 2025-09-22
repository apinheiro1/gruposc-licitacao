import { IconButton, Stack, Typography } from "@mui/material";
import AutoSizer from 'react-virtualized-auto-sizer';
import { Grid } from "@mui/system";
import { AgColDef, AgTable, InputControl, Button, CardFilter, AsyncAutocompleteControl, AsyncAutocompleteOdataRef, SelectControl } from "gruposc-ui";
import { useForm } from "react-hook-form";
import { useEffect, useRef, useState } from "react";
import { initialFilterValues, PedidoFilter, PedidoModel } from "../types/Pedido";
import productTableService from "../services/ProductTableService";
import dayjs from "dayjs";
import { Link } from "react-router";
import { RiAddFill } from "react-icons/ri";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import { AtendenteModel, ClienteModel, EstabelecimentoModel, ItemModel, StatusModel } from "../types/PedidoParams";
import { PiDownloadSimple, PiX } from "react-icons/pi";
import ModalFollowUp from "./modals/ModalFollowUp";
import ModalCancelarPedido from "./modals/ModalCancelar";
import { roleConstants, useRolePermissions } from "@gruposc/auth";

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

export default function PedidoDeVendaList() {
  const pageSize = 50;

  const { permissions } = useRolePermissions(componentRoles);

  const columns: AgColDef<PedidoModel, any>[] = [
    {
      headerName: "Nº Pedido",
      field: "pedidoId",
      cellStyle: { cursor: "pointer" },
      onCellClicked: ({ data }) => {
        openPedidoFollowUp([data.pedidoId, data.atendente]);
      },
    },
    {
      headerName: "Data Pedido",
      field: "pedidoData",
      cellRenderer: ({ data }) => dayjs(data.pedidoData).format('DD/MM/YYYY'),
    },
    { headerName: "Cliente", field: "cliente" },
    {
      headerName: "Data da Reserva",
      field: "dataReserva",
      cellRenderer: ({ data }) => !data.dataReserva ? "" : dayjs(data.dataReserva).format('DD/MM/YYYY HH:mm:ss'),
    },
    { headerName: "Embarque", field: "numeroEmbarque" },
    { headerName: "NF", field: "notaFiscal" },
    { headerName: "NF Triangular", field: "notaFiscalTriangular" },
    { headerName: "Status", field: "status" },
    { headerName: "Atendente", field: "atendente" },
    {
      minWidth: 72,
      maxWidth: 72,
      resizable: false,
      cellRenderer: ({ data }): React.JSX.Element | null => {
      const enabled = data.ehCancelavel;
      if (
        permissions.log_visualizar
      ) {
        return (
          <Stack direction="row" gap="4px">
            <IconButton
              onClick={() => openPedidoCancelamento(data.pedidoId)}
              color={enabled ? "error" : "default"}
              disabled={!enabled}
            >
              <PiX />
            </IconButton>
          </Stack>
        );
      }

      return null;
    },

    },
    {
      minWidth: 72,
      maxWidth: 72,
      resizable: false,
      cellRenderer: ({ data }): React.JSX.Element | null => {
      if (
        permissions.visualizar
      ) {
        return (
          <Stack direction="row" gap="4px">
            <Link to={`/pedido-venda/${data.pedidoId}/edit`}>
              <IconButton>
                <HiOutlineMagnifyingGlass />
              </IconButton>
            </Link>
          </Stack>
        );
      }

      return null;
    },

    },
  ];

  const { control, handleSubmit, reset } = useForm<PedidoFilter>({
    defaultValues: initialFilterValues,
  });
  const [filters, setFilters] = useState<PedidoFilter>(initialFilterValues);

  const [currentPage, setCurrentPage] = useState(1);
  const [tableData, setTableData] = useState<PedidoModel[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);


  const estabelecimentoRef = useRef<AsyncAutocompleteOdataRef>(null);
  const statusRef = useRef<AsyncAutocompleteOdataRef>(null);
  const atendenteRef = useRef<AsyncAutocompleteOdataRef>(null);
  const itemRef = useRef<AsyncAutocompleteOdataRef>(null);

  const [pedidoFollowUp, openPedidoFollowUp] = useState<[number, string]>([0, ""]);
  const [pedidoCancelamento, openPedidoCancelamento] = useState(0);

  function onClear() {
    reset({ ...initialFilterValues });
    setFilters(initialFilterValues);
    estabelecimentoRef.current?.cleanInput();
    statusRef.current?.cleanInput();
    atendenteRef.current?.cleanInput();
    itemRef.current?.cleanInput();
  }

  function onSearch(formValues: PedidoFilter) {
    setFilters(formValues);
  }

  async function handleGetData(page: number) {
    setLoading(true);
    try {
      let parsedFilters = { ...filters } as any;
      if(parsedFilters.clienteId) {
        parsedFilters.clienteId = parsedFilters.clienteId.clienteId;
      }
      if (parsedFilters.estabelecimentoId) {
        parsedFilters.estabelecimentoId = parsedFilters.estabelecimentoId.estabelecimentoId;
      }
      if (parsedFilters.status) {
        parsedFilters.status = parsedFilters.status.pedidoStatusId;
      }
      if (parsedFilters.atendenteId) {
        parsedFilters.atendenteId = parsedFilters.atendenteId.usuarioId;
      }
      if (parsedFilters.pedidoItemId) {
        parsedFilters.pedidoItemId = parsedFilters.pedidoItemId.id;
      }
      for (const [key, value] of Object.entries(parsedFilters)
      ) {
        if (value === undefined || value == "" || value == null) {
          delete parsedFilters[key];
        }
      }
      const { data: rows = [], hasNextPage = false } = await productTableService.pesquisaPedido({
        ...parsedFilters,
        pageNumber: page,
        pageSize
      });

      setTableData(prev => {
        const newData = page > 1 ? [...prev, ...rows] : rows;
        setCount(hasNextPage ? page * pageSize + 1 : newData.length);
        return newData;
      });

      setCurrentPage(page);
    } finally {
      setLoading(false);
    }
  }


  function renderClienteOption(props, option: ClienteModel) {
    return (
      <li {...props} key={`${option.clienteId}`}>
        <Stack direction="column" flexGrow={1}>
          <Typography sx={{ fontSize: 12, fontWeight: 600 }} color="var(--mui-palette-primary-main)" >
            {option.clienteRazaoSocial}
          </Typography>
          <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
            <Grid size={{ xs: 12 }} >
              <Typography sx={{ fontSize: 11 }} color="var(--mui-palette-neutral-800)" >
                <strong>ERP ID:</strong> {option.clienteIdERP}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Typography sx={{ fontSize: 11 }} color="var(--mui-palette-neutral-800)" >
                <strong>CNPJ:</strong> {option.clienteCNPJ}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Typography sx={{ fontSize: 11 }} color="var(--mui-palette-neutral-800)" >
                <strong>TIPO DE CRÉDITO:</strong> {option.clienteTipoCredito}
              </Typography>
            </Grid>
          </Grid>
        </Stack>
      </li>
    );
  }

  function renderCDOption(props, option: EstabelecimentoModel) {
    return (
      <li {...props} key={`${option.estabelecimentoId}`}>
        <Stack direction="column" flexGrow={1}>
          <Typography sx={{ fontSize: 12, fontWeight: 600 }} color="var(--mui-palette-primary-main)" >
            {option.estabelecimentoId} - {option.estabelecimentoRazaoSocial}
          </Typography>
        </Stack>
      </li>
    );
  }

  function filtersRender() {
    const defaultSize = {
      lg: 3,
      md: 3,
      xs: 9,
    }
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
        <Grid size={defaultSize}>
          <SelectControl
            control={control}
            label="Filtrar por:"
            name="dataExpedicao"
            options={[
              { value: "false", label: "Data Emissão" },
              { value: "true", label: "Data Expedição" },
            ]}
          />
        </Grid>
        <Grid size={defaultSize}>
          <InputControl
            control={control}
            label="Pedido de:"
            name="dataPedidoDe"
            type="date"
          />
        </Grid>
        <Grid size={defaultSize}>
          <InputControl
            control={control}
            label="Até:"
            name="dataPedidoAte"
            type="date"
          />
        </Grid>
        <Grid size={defaultSize}>
          <InputControl
            control={control}
            label="Nº Pedido:"
            name="pedidoId"
            type="number"
          />
        </Grid>
        <Grid size={defaultSize}>
          <AsyncAutocompleteControl
            control={control}
            name="clienteId"
            label="Cliente:"
            fetchOptions={productTableService.listClientes}
            getOptionLabel={(opt) => `${opt.clienteId}`}
            getOptionKey={(opt) => opt.clienteId}
            paginated
            renderOption={renderClienteOption}
          />
        </Grid>
        <Grid size={defaultSize}>
          <InputControl
            control={control}
            label="ERP:"
            name="clienteIdErp"
          />
        </Grid>
        <Grid size={defaultSize}>
          <InputControl
            control={control}
            label="Contrato:"
            name="contratoId"
          />
        </Grid>
        <Grid size={defaultSize}>
          <InputControl
            control={control}
            label="Empenho:"
            name="empenhoId"
          />
        </Grid>
        <Grid size={defaultSize}>
          <InputControl
            control={control}
            label="CPF:"
            name="cPF"
          />
        </Grid>
        <Grid size={defaultSize}>
          <InputControl
            control={control}
            label="NF:"
            name="notaFiscal"
          />
        </Grid>
        <Grid sx={{ width: '100%' }} />
        <Grid size={defaultSize}>
          <AsyncAutocompleteControl
            control={control}
            label="CD:"
            name="estabelecimentoId"
            fetchOptions={productTableService.listEstabelecimentos}
            getOptionLabel={(opt: EstabelecimentoModel) => opt.estabelecimentoRazaoSocial}
            getOptionKey={(opt: EstabelecimentoModel) => opt.estabelecimentoId}
            paginated
            renderOption={renderCDOption}
            ref={estabelecimentoRef}
          />
        </Grid>
        <Grid size={defaultSize}>
          <AsyncAutocompleteControl
            control={control}
            label="Status:"
            name="status"
            fetchOptions={productTableService.listStatus}
            getOptionLabel={(opt: StatusModel) => opt.pedidoStatusDescricao}
            getOptionKey={(opt: StatusModel) => opt.pedidoStatusId}
            paginated
            ref={statusRef}
          />
        </Grid>
        <Grid size={defaultSize}>
          <AsyncAutocompleteControl
            control={control}
            label="Atendente:"
            name="atendenteId"
            fetchOptions={productTableService.listAtendentes}
            getOptionLabel={(opt: AtendenteModel) => opt.usuarioNome}
            getOptionKey={(opt: AtendenteModel) => opt.usuarioId}
            paginated
            ref={atendenteRef}
          />
        </Grid>

        <Grid size={defaultSize}>
          <AsyncAutocompleteControl
            control={control}
            label='Item:'
            name='pedidoItemId'
            fetchOptions={productTableService.listItems}
            getOptionLabel={(opt: ItemModel) => opt.descricao}
            getOptionKey={(opt: ItemModel) => opt.id}
            paginated
            ref={itemRef}
          />
        </Grid>
      </Grid>
    );
  }

  function renderHeaderButtons() {
    return (
      <>
        <Link to='/pedido-venda/new'>
          <Button variant='contained' color='primary' startIcon={<RiAddFill />}>
            Novo
          </Button>
        </Link>
      </>
    );
  }

  function renderExportar() {
    return (
      <>
        <Button
          variant='contained'
          color='secondary'
          startIcon={<PiDownloadSimple />}
          onClick={() => productTableService.exportarPedido(filters)}
        >
          Exportar
        </Button>
      </>
    )
  }

  useEffect(() => {
    setTableData([]);
    setCount(0);
    handleGetData(1);
  }, [filters]);


  return (
    <>
      <Stack direction="column" flexGrow={1} flexBasis={0} gap={"14px"} height={"100%"}>
        <CardFilter
          title="Filtros"
          onClear={onClear}
          onSearch={handleSubmit(onSearch)}
          additionalButtonsLeft={[renderExportar()]}
          singleFilter={filtersRender()}
          headerButtons={renderHeaderButtons()}
        />
        <Stack sx={{ flex: 1, height: "100%" }} gap="16px">
          <AutoSizer>
            {({ height, width }) => (
              <AgTable<PedidoModel>
                columnDefs={columns}
                getRowStyle={(params) => {
                  if (params.data && params.data.temDivergencia) {
                    return { color: "var(--mui-palette-error-main)" };
                  }
                  if (params.data && params.data.reservaAguardandoCliente) {
                    return { color: "var(--mui-palette-warning-main)" };
                  }
                  return {};
                }}
                rowData={tableData}
                onGetData={handleGetData}
                totalCount={count}
                paginationType="infinite"
                pageSize={pageSize}
                loading={loading}
                page={currentPage}
                autoFireFirstTime={false}
                height={height}
                width={width}
              />
            )}
          </AutoSizer>
        </Stack>
      </Stack>

      <ModalFollowUp
        pedido={pedidoFollowUp}
        onClose={() => {
          openPedidoFollowUp([0, ""]);
        }}
      />;
      <ModalCancelarPedido
        pedido={pedidoCancelamento}
        onClose={(saved: boolean) => {
          openPedidoCancelamento(0);
          if (saved) {
            handleGetData(currentPage);
          }
        }}
      />;
    </>
  );
}
