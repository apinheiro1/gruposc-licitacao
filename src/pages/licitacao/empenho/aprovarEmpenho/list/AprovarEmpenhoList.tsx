import { Stack } from "@mui/system";
import {
  Button,
  CardFilter,
  InputControl,
  AutocompleteControl,
  SelectOptionType,
  AgTable,
  AgColDef,
  SelectControl,
  AsyncAutocompleteControl,
  AsyncAutocompleteControlProps,
  AsyncAutocompleteOdataRef,
  AsyncAutocompleteRef,
  InputDateControl,
} from "gruposc-ui";
import { Controller, useForm } from "react-hook-form";
import {
  Chip,
  FormControlLabel,
  Grid2 as Grid,
  IconButton,
} from "@mui/material";
import { PiDownloadSimple } from "react-icons/pi";
import { FaCircle } from "react-icons/fa";
import { BsHandThumbsUpFill, BsHandThumbsDownFill } from "react-icons/bs";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";

import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { AprovarEmpenhoStatus } from "../../constants/AprovarEmpenhoConstants";
import FabricanteService from "../../services/FabricanteService";
import RepresentanteService from "../../services/RepresentanteService";
import { AprovarEmpenhoApiList } from "../../types/AprovarEmpenhoTypes";
import AprovarEmpenhoService from "../../services/AprovarEmpenhoService";
import AutoSizer from "react-virtualized-auto-sizer";
import { LogAprovarEmpenho } from "./LogAprovarEmpenho";
import FilialService from "../../services/FilialService";
import dayjs from "dayjs";
import Checkbox from "@mui/material/Checkbox";
import AprovarEmpenhoFiltroHistoricoService from "../../services/AprovarEmpenhoFiltroHistoricoService";
import {
  aprovarEmepnhoDefaultFilters,
  AprovarEmpenhoFilterForm,
  prepareAprovarEmpenhoApiFilters,
} from "./types/AprovarEmpenhoTypes";
import { MotivoAprovarEmpenho } from "./MotivoAprovarEmpenho";
import { RepresentanteApiList } from "../../types/RepresentanteTypes";
import { FabricanteApiList } from "../../types/FabricanteTypes";
import { roleConstants, useRolePermissions } from "@gruposc/auth";

const USUARIO_AUTHENTICADO = "JOSE.NETO.EXT";
const STATUS_APROVAR_EMPENHO = Object.values(AprovarEmpenhoStatus).reduce(
  (acc, item) => {
    acc[item.value] = item.label;
    return acc;
  },
  {}
);

const componentRoles = {
  aprovar:
    roleConstants.licitacao.aprovar_empenho
      .ocx_vendas_licitacoes_aprovar_empenho_aprovar,
  reprovar:
    roleConstants.licitacao.aprovar_empenho
      .ocx_vendas_licitacoes_aprovar_empenho_reprovar,
  exportar:
    roleConstants.licitacao.aprovar_empenho
      .ocx_vendas_licitacoes_aprovar_empenho_exportar,
  log_visualizar:
    roleConstants.licitacao.aprovar_empenho
      .ocx_vendas_licitacoes_aprovar_empenho_log_visualizar,
} as const;
 
export function AprovarEmpenhoList() {
  useDispatchRouteChangeEvent({ data: { title: "Aprovar Empenho" } });

  const { permissions } = useRolePermissions(componentRoles);

  const pageSize = 50;
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [count, setCount] = useState(0);
  const [motivoAprovarIndex, setMotivoAprovarIndex] = useState(-1);
  const [logIndex, setLogIndex] = useState(-1);
  const [approveAction, setApproveAction] = useState<
    "APROVAR" | "REPROVAR" | null
  >(null);

  const { control, handleSubmit, reset, watch } =
    useForm<AprovarEmpenhoFilterForm>({
      defaultValues: aprovarEmepnhoDefaultFilters,
    });

  const mostrarHistorico = watch("mostrarHistoricoAprovacao");

  const [filters, setFilters] = useState<AprovarEmpenhoFilterForm>(
    aprovarEmepnhoDefaultFilters
  );

  const { data: filiais } = useQuery<SelectOptionType[]>({
    queryKey: ["filiais"],
    queryFn: () =>
      FilialService.list().then((data) =>
        data.map((item) => {
          const id = String(item.estabelecimentoId).padStart(2, "0");
          return {
            label: `${id} - ${item.estabelecimentoRazaoSocial}`,
            value: item.estabelecimentoId,
          };
        })
      ),
  });

  const representanteRef = useRef<AsyncAutocompleteOdataRef>(null);
  const laboratorioRef = useRef<AsyncAutocompleteOdataRef>(null);
  const filialRef = useRef<AsyncAutocompleteRef>(null);

  useEffect(() => {
    handleGetData(1);
    setCount(0);
  }, [filters]);

  useEffect(() => {
    if (mostrarHistorico) {
      reset({
        ...aprovarEmepnhoDefaultFilters,
        mostrarHistoricoAprovacao: true,
      });
      setCount(0);
      setCurrentPage(1);
    }
  }, [mostrarHistorico]);

  function fetchRepresentantes(query: string, page: number) {
    return RepresentanteService.list({
      nome: query,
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

  function calcularPaginacao<T>(
    rows: T[],
    hasNextPage: boolean,
    page: number,
    currentPage: number,
    pageSize: number,
    previousData: T[]
  ) {
    let newData = [...rows];

    if (page > currentPage) {
      newData = [...previousData, ...newData];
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

    return { newData, newCount };
  }

  async function handleGetData(page: number) {
    let apiFilters = {
      ...prepareAprovarEmpenhoApiFilters(filters),
      pageNumber: page,
      pageSize,
    };
    setLoadingData(true);

    let request: Promise<any>;

    if (mostrarHistorico) {
      request = AprovarEmpenhoFiltroHistoricoService.list(apiFilters);
    } else {
      request = AprovarEmpenhoService.list({
        usuarioId: USUARIO_AUTHENTICADO,
        ...apiFilters,
      });
    }

    request
      .then((res) => {
        const { data: rows, hasNextPage } = res;

        const { newData, newCount } = calcularPaginacao(
          rows ?? [],
          hasNextPage ?? false,
          page,
          currentPage,
          pageSize,
          data
        );

        setCurrentPage(page);
        setData(newData);
        setCount(newCount);
      })
      .catch((err) => {
        console.log("erro handleGetData", err);
      })
      .finally(() => {
        setLoadingData(false);
      });
  }

  function handleClear() {
    reset({ ...aprovarEmepnhoDefaultFilters });
    representanteRef.current?.cleanInput();
    laboratorioRef.current?.cleanInput();
    filialRef.current?.cleanInput();
    setFilters(aprovarEmepnhoDefaultFilters);
    setCount(0);
    setCurrentPage(1);
  }

  function handleSearch(data: AprovarEmpenhoFilterForm) {
    setFilters(data);
  }

  function handleCloseLog() {
    setLogIndex(-1);
  }

  function handleCloseMotivoAprovarEmpenho() {
    setMotivoAprovarIndex(-1);
    setApproveAction(null);
  }

  async function handleDownloadExcelFilter() {
    const apiFilters = prepareAprovarEmpenhoApiFilters(filters);
    setLoadingData(true);

    try {
      await AprovarEmpenhoService.downloadExcel({
        usuarioId: USUARIO_AUTHENTICADO,
        exportarComo: "Excel",
        ...apiFilters,
      });
    } catch (e) {
      console.log("erro handleGetData", e);
    }
  }

  const columns: AgColDef<AprovarEmpenhoApiList>[] = [
    { field: "clienteIdERP", headerName: "Cód. Cliente ERP", minWidth: 150 },
    {
      field: "clienteRazaoSocial",
      headerName: "Razão Social",
      minWidth: 220,
    },
    {
      field: "empenhoData",
      headerName: "Data do Empenho",
      minWidth: 150,
      cellRenderer: ({ data: row }) =>
        dayjs(row.empenhoData).format("DD/MM/YYYY"),
    },
    {
      field: "empenhoCodigoId",
      headerName: "Empenho/Documento",
      maxWidth: 200,
      minWidth: 200,
    },
    { field: "itemId", headerName: "Código", minWidth: 150 },
    { field: "itemDescricao", headerName: "Descrição", minWidth: 150 },
    {
      field: "clienteEndereco",
      headerName: "Endereço de Entrega",
      minWidth: 220,
    },
    { field: "empenhoItemQtd", headerName: "Quantidade", minWidth: 150 },
    {
      field: "contratoLicitacaoId",
      headerName: "Contrato/Licitação",
      minWidth: 220,
    },
    {
      field: "empenhoItemQtdeValor",
      headerName: "Valor",
      minWidth: 150,
      cellRenderer: ({ value }) => {
        if (typeof value !== "number") return "R$ 0,00";
        return value.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        });
      },
    },
    {
      field: "empenhoItemQtdeValor",
      headerName: "Valor Total",
      minWidth: 150,
      cellRenderer: ({ value }) => {
        if (typeof value !== "number") return "R$ 0,00";
        return value.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        });
      },
    },
    {
      field: "usuarioId",
      headerName: "Usuário",
      minWidth: 150,
      hide: mostrarHistorico,
    },
    {
      field: "empenhoSituacao",
      headerName: "Status",
      minWidth: 150,
      cellRenderer: ({ data: row }) => {
        const label = STATUS_APROVAR_EMPENHO[row.empenhoSituacao];
        let icon;

        if (
          row.empenhoSituacao === AprovarEmpenhoStatus.aguardandoAprovacao.value
        ) {
          icon = (
            <FaCircle
              size={14}
              color="var(--mui-palette-warning-main)"
              height="fill"
            />
          );
        }
        if (row.empenhoSituacao === AprovarEmpenhoStatus.aprovado.value) {
          icon = (
            <FaCircle
              size={14}
              color="var(--mui-palette-success-main)"
              height="fill"
            />
          );
        }
        if (row.empenhoSituacao === AprovarEmpenhoStatus.reprovado.value) {
          icon = (
            <FaCircle
              size={14}
              color="var(--mui-palette-error-600)"
              height="fill"
            />
          );
        }

        return (
          <Chip icon={icon} label={label} size="small" variant="outlined" />
        );
      },
    },
    {
      field: "usuarioAprovadorName",
      headerName: "Usuário Aprovador",
      minWidth: 150,
    },
    {
      field: "empenhoMotivoAprovacao",
      headerName: "Descrição/Motivo",
      maxWidth: 220,
      minWidth: 220,
    },
    {
      field: "empenhoDataAprovacao",
      headerName: "Data Aprov/Repro",
      minWidth: 175,
      cellRenderer: ({ data: row }) =>
        row.empenhoDataAprovacao
          ? dayjs(row.empenhoDataAprovacao).format("DD/MM/YYYY HH:mm:ss")
          : "",
    },
    {
      field: "clienteTipoCredito",
      headerName: "Tipo Crédito",
      minWidth: 150,
      hide: mostrarHistorico,
    },
    {
      field: "usuarioPodeAprovarReprovar",
      headerName: "Aprovar",
      maxWidth: 150,
      minWidth: 150,
      hide: mostrarHistorico,
      cellRenderer: ({ data: row, node: { rowIndex } }) => (
        <>
          {permissions.aprovar && (
            <Stack
              direction="row"
              gap="4px"
              justifyContent="center"
              alignItems="center"
            >
              <IconButton
                disabled={!row.usuarioPodeAprovarReprovar}
                onClick={() => {
                  setMotivoAprovarIndex(rowIndex);
                  setApproveAction("APROVAR");
                }}
              >
                <BsHandThumbsUpFill />
              </IconButton>
            </Stack>
          )}
        </>
      ),
    },
    {
      field: "usuarioPodeAprovarReprovar",
      headerName: "Reprovar",
      maxWidth: 150,
      minWidth: 150,
      hide: mostrarHistorico,
      cellRenderer: ({ data: row, node: { rowIndex } }) => (
        <>
          {permissions.reprovar && (
            <Stack
              direction="row"
              gap="4px"
              justifyContent="center"
              alignItems="center"
            >
              <IconButton
                disabled={!row.usuarioPodeAprovarReprovar}
                onClick={() => {
                  setMotivoAprovarIndex(rowIndex);
                  setApproveAction("REPROVAR");
                }}
              >
                <BsHandThumbsDownFill />
              </IconButton>
            </Stack>
          )}
        </>
      ),
    },
    {
      field: "itemId",
      headerName: "Log",
      maxWidth: 150,
      minWidth: 150,
      hide: mostrarHistorico,
      cellRenderer: ({ data: row, node: { rowIndex } }) => {
        if (
          permissions.log_visualizar &&
          [
            AprovarEmpenhoStatus.aprovado.value,
            AprovarEmpenhoStatus.reprovado.value,
          ].includes(row.empenhoSituacao)
        ) {
          return (
            <Stack
              direction="row"
              gap="4px"
              justifyContent="center"
              alignItems="center"
            >
              <IconButton onClick={() => setLogIndex(rowIndex)}>
                <HiOutlineMagnifyingGlass />
              </IconButton>
            </Stack>
          );
        }

        return null;
      },
    },
  ];

  function renderSingleFilter() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
        <Grid
          size={{
            lg: 12,
            md: 12,
            xs: 12,
          }}
        >
          <Stack direction="column" py={2}>
            <Controller
              name="mostrarHistoricoAprovacao"
              control={control}
              defaultValue={false}
              render={({ field }) => (
                <FormControlLabel
                  control={<Checkbox {...field} checked={!!field.value} />}
                  label="Visualizar históricos Aprovação?"
                  sx={{ alignSelf: "flex-start" }}
                />
              )}
            />
          </Stack>
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputDateControl
            control={control}
            label="Data do Empenho de"
            name="filtroPeriodoInicio"
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputDateControl
            control={control}
            label="até"
            name="filtroPeriodoFim"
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
            label="Cód. Cliente ERP"
            name="clienteIdERP"
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <SelectControl
            control={control}
            label="Status"
            name="empenhoSituacao"
            options={Object.values(AprovarEmpenhoStatus)}
            disabled={mostrarHistorico}
          />
        </Grid>
      </Grid>
    );
  }

  function renderAllFilters() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
        <Grid
          size={{
            lg: 12,
            md: 12,
            xs: 12,
          }}
        >
          <Stack direction="column" py={2}>
            <Controller
              name="mostrarHistoricoAprovacao"
              control={control}
              defaultValue={false}
              render={({ field }) => (
                <FormControlLabel
                  control={<Checkbox {...field} checked={!!field.value} />}
                  label="Visualizar históricos Aprovação?"
                  sx={{ alignSelf: "flex-start" }}
                />
              )}
            />
          </Stack>
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputDateControl
            control={control}
            label="Data do Empenho de"
            name="filtroPeriodoInicio"
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputDateControl
            control={control}
            label="até"
            name="filtroPeriodoFim"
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
            label="Cód. Cliente ERP"
            name="clienteIdERP"
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <SelectControl
            control={control}
            label="Status"
            name="empenhoSituacao"
            options={Object.values(AprovarEmpenhoStatus)}
            disabled={mostrarHistorico}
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
            label="Razão social"
            name="clienteRazaoSocial"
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
            label="CD"
            name="filiais"
            options={filiais}
            ref={filialRef}
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <AsyncAutocompleteControl
            control={control}
            label="Laboratório"
            name="fabricanteNome"
            fetchOptions={fetchLaboratorios}
            getOptionLabel={(opt: FabricanteApiList) => opt.fabricanteNome}
            getOptionKey={(opt: FabricanteApiList) => opt.fabricanteId}
            paginated
            ref={laboratorioRef}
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
            label="Contrato"
            name="contratoLicitacaoId"
          />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <AsyncAutocompleteControl
            control={control}
            label="Representante"
            name="representante"
            fetchOptions={fetchRepresentantes}
            getOptionLabel={(opt: RepresentanteApiList) =>
              opt.representanteNome
            }
            getOptionKey={(opt: RepresentanteApiList) => opt.representanteId}
            paginated
            ref={representanteRef}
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
            label="Empenho"
            name="empenhoCodigoId"
          />
        </Grid>
      </Grid>
    );
  }

  function renderHeaderButtons() {
    return (
      <>
        {permissions.exportar && (
          <Button
            onClick={() => {
              handleDownloadExcelFilter();
            }}
            variant="contained"
            color="secondary"
            startIcon={<PiDownloadSimple />}
          >
            Exportar
          </Button>
        )}
      </>
    );
  }

  return (
    <Stack
      direction="column"
      flexGrow={1}
      flexBasis={0}
      gap={"14px"}
      height="100%"
    >
      <CardFilter
        title="Filtros"
        onClear={handleClear}
        onSearch={handleSubmit(handleSearch)}
        headerButtons={renderHeaderButtons()}
        allFilters={renderAllFilters()}
        singleFilter={renderSingleFilter()}
      />

      <Stack flexGrow={1}>
        <AutoSizer>
          {({ height, width }) => (
            <AgTable<AprovarEmpenhoApiList>
              columnDefs={columns}
              rowData={data}
              totalCount={count}
              paginationType="infinite"
              onGetData={handleGetData}
              pageSize={pageSize}
              loading={loadingData}
              page={currentPage}
              autoFireFirstTime={false}
              height={height}
              minHeight={height}
              width={width}
            />
          )}
        </AutoSizer>

        <MotivoAprovarEmpenho
          item={motivoAprovarIndex >= 0 ? data[motivoAprovarIndex] : null}
          onClose={handleCloseMotivoAprovarEmpenho}
          approve={approveAction === "APROVAR"}
        />

        <LogAprovarEmpenho item={data[logIndex]} onClose={handleCloseLog} />
      </Stack>
    </Stack>
  );
}
