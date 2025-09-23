import { Stack } from "@mui/system";
import {
  Button,
  CardFilter,
  InputControl,
  AutocompleteControl,
  SelectOptionType,
  AgColDef,
  AgTable,
  ICellRendererParams,
  AsyncAutocompleteControl,
} from "gruposc-ui";
import AutoSizer from "react-virtualized-auto-sizer";
import { useForm } from "react-hook-form";
import {
  Checkbox,
  Grid2 as Grid,
  IconButton,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { RiAddFill } from "react-icons/ri";

import {
  ContratoApiList,
  ContratoFilterForm,
  ContratoTypesUtils,
} from "../types/ContratoTypes";
import { StatusLab } from "../constants/ContratoConstants";
import { useProdutosLogic } from "@/hooks/useProdutosLogic";
import ModalidadeService from "../services/ModalidadeService";
import FabricanteService from "../services/FabricanteService";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { Link } from "react-router";
import RepresentanteService from "../services/RepresentanteService";
import ContratoService from "../services/ContratoService";
import FilialService from "../services/FilialService";
import { PiPencilSimple } from "react-icons/pi";
import { toast } from "react-toastify";
import { roleConstants, useRolePermissions } from "@gruposc/auth";

const STATUS_LAB = Object.values(StatusLab);

const defaultFilters: Partial<ContratoFilterForm> = {
  dataEmissaoInicio: dayjs().subtract(3, "month").format("YYYY-MM-DD"),
  dataEmissaoFim: dayjs().format("YYYY-MM-DD"),
  modalidadeId: [],
  ufCliente: [],
  statusLab: [],
  itemId: [],
  fabricanteId: [],
  representanteId: [],
  dataVigenciaIni: "",
  dataVigenciaFim: "",
  contratoLicitacaoId: "",
  estabelecimentoId: null,
  contratoStatusId: null,
  clienteCNPJ: "",
  clienteRazaoSocial: "",
  propostaIdOrigem: "",
  checklistOrigem: "",
  licitLab: "",
  exportarComo: "",
};

const componentRoles = {
  visualizar:
    roleConstants.licitacao.contratos
      .ocx_vendas_licitacoes_contratos_visualizar,
  criar:
    roleConstants.licitacao.contratos
      .ocx_vendas_licitacoes_contratos_criar,
  editar:
    roleConstants.licitacao.contratos
      .ocx_vendas_licitacoes_contratos_editar,
} as const;

export function ContratoList() {
  useDispatchRouteChangeEvent({ data: { title: "Contrato/Licitação" } });

  const { permissions } = useRolePermissions(componentRoles);

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("lg"));

  const { control, handleSubmit, reset, watch } = useForm<ContratoFilterForm>({
    defaultValues: defaultFilters,
  });

  const [filters, setFilters] =
    useState<Partial<ContratoFilterForm>>(defaultFilters);

  const [currentPage, setCurrentPage] = useState(1);
  const [dataContratos, setDataContratos] = useState<ContratoApiList[]>([]);
  const [count, setCount] = useState(0);
  const [loadingContratos, setLoadingContratos] = useState(true);
  const pageSize = 50;

  const { data: modalidades } = useQuery<SelectOptionType[]>({
    queryKey: ["modalidades"],
    queryFn: () =>
      ModalidadeService.list().then((data) =>
        data.map((item) => ({
          label: item.modalidadeLicitacaoDescricao,
          value: item.modalidadeLicitacaoId,
        }))
      ),
  });

  const { data: fabricantes } = useQuery<SelectOptionType[]>({
    queryKey: ["fabricantes"],
    queryFn: () =>
      FabricanteService.list().then((data) =>
        data.map((item) => ({
          label: item.fabricanteNome,
          value: item.fabricanteId,
        }))
      ),
  });

  const { produtos } = useProdutosLogic();

  const { data: filiais } = useQuery<SelectOptionType[]>({
    queryKey: ["filiais"],
    queryFn: () =>
      FilialService.list().then((data) =>
        data.map((item) => ({
          label: `${item.id} - ${item.estabelecimentoRazaoSocial} | ${item.ufId}`,
          value: item.id,
        }))
      ),
  });

  const { data: representantes } = useQuery<SelectOptionType[]>({
    queryKey: ["representantes"],
    queryFn: () =>
      RepresentanteService.list().then((data) =>
        data.map((item) => ({
          label: item.representanteNome,
          value: item.representanteId,
        }))
      ),
  });

  const { data: contratoStatus } = useQuery<SelectOptionType[]>({
    queryKey: ["contratoStatus"],
    queryFn: () =>
      ContratoService.listStatus().then((data) =>
        data.map((item) => ({
          label: item.contratoStatusDescricao,
          value: item.contratoStatusId,
        }))
      ),
  });

  const { data: ufsCliente } = useQuery<SelectOptionType[]>({
    queryKey: ["ufsCliente"],
    queryFn: () =>
      ContratoService.listUf().then((data) =>
        data.map((item) => ({
          label: item.ufId,
          value: item.ufId,
        }))
      ),
  });

  const fabricantesSelecionados = watch("fabricanteId");
  const modalidadesSelecionadas = watch("modalidadeId");
  const representantesSelecionados = watch("representanteId");
  const ufClienteSelecionados = watch("ufCliente");
  const statusLabSelecionadas = watch("statusLab");

  useEffect(() => {
    handleGetData(1);
    setDataContratos([]);
    setCount(0);
  }, [filters]);


  async function handleGetData(page: number) {
    setLoadingContratos(true);

    console.log(filters);

    try {
      const response = await ContratoService.list(
        ContratoTypesUtils.toApiFilter(filters, {
          pageNumber: page,
          pageSize,
        })
      );

      const { data: rows, hasNextPage } = response;

      let newData = [...rows];

      if (page > currentPage) {
        newData = [...dataContratos, ...newData];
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
      setDataContratos(newData);
      setCount(newCount);
      setLoadingContratos(false);
    } catch (e) {
      console.log("erro handleGetData", e);
    }
  }

  function getTableColumns() {
    const columns: AgColDef<ContratoApiList>[] = [
      {
        field: "contratoLicitacaoId",
        headerName: "Contrato Licitação",
        minWidth: 100,
        width: 100,
        wrapHeaderText: true,
        flex: 0,
      },
      {
        field: "estabelecimentoId",
        headerName: "CD",
        flex: 1,
        cellRenderer: ({ data }: ICellRendererParams) =>
          `${data.estabelecimentoId} - ${data.estabelecimentoRazaoSocial}`,
      },
      {
        field: "clienteCNPJ",
        headerName: "CNPJ",
        minWidth: 150,
        width: 150,
        flex: 0,
      },
      { field: "clienteRazaoSocial", headerName: "Razão Social", flex: 1 },
      {
        field: "contratoStatusId",
        headerName: "Status",
        minWidth: 150,
        width: 150,
        flex: 0,
      },
      {
        field: "contratoLicitacaoData",
        headerName: "Data Contrato",
        minWidth: 150,
        width: 150,
        flex: 0,
        cellRenderer: ({ data: row }) =>
          dayjs(row.contratoLicitacaoData).format("DD/MM/YYYY"),
      },
      {
        field: "contratoLicitacaoDataEmissao",
        headerName: "Data Lançamento",
        minWidth: 150,
        width: 150,
        flex: 0,
        cellRenderer: ({ data: row }) =>
          dayjs(row.contratoLicitacaoDataEmissao).format("DD/MM/YYYY"),
      },
      {
        field: "usuarioId",
        headerName: "Usuário",
        minWidth: 150,
        width: 150,
        flex: 0,
      },
      {
        field: "contratoLicitacaoSeq",
        headerName: "Ações",
        minWidth: 90,
        width: 90,
        flex: 0,
        cellRenderer: ({ data: row }): React.JSX.Element | null => {
          if (
            permissions.editar
          ) {
            return (
              <Stack direction="row" gap="4px">
                <Tooltip title="Editar">
                  <Link to={`/contrato/${row.contratoLicitacaoSeq}/edit`}>
                    <IconButton>
                      <PiPencilSimple />
                    </IconButton>
                  </Link>
                </Tooltip>
              </Stack>
            );
          }

          return null;
        },

      },
    ];

    return columns;
  }

  const clearedFilters = {
    ...defaultFilters,
    dataEmissaoInicio: "",
    dataEmissaoFim: ""
  };

  function handleClear() {
    reset({ ...clearedFilters });
    setFilters(clearedFilters);
  }

  function handleSearch(data: ContratoFilterForm) {
    const IsEmpty = JSON.stringify(data) === JSON.stringify(clearedFilters);

    if (IsEmpty) {
      toast.error("Nenhum filtro foi definido para a seleção dos dados.");
      return;
    }
    setFilters(data);
  }

  function renderGenericOption(
    props: any,
    option: SelectOptionType,
    selecteds: SelectOptionType[]
  ) {
    const checked =
      selecteds.find((item) => item.value === option.value) != null;

    return (
      <li {...props} key={option.value}>
        <Stack direction="row" flexGrow={1} gap="8px" alignItems="center">
          <Stack>
            <Checkbox sx={{ width: 16, height: 16 }} checked={checked} />
          </Stack>
          <Typography
            sx={{ fontSize: 12, fontWeight: 600 }}
            color="var(--mui-palette-primary-main)"
          >
            {option.label}
          </Typography>
        </Stack>
      </li>
    );
  }

  function renderAllFilters() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
        <Grid size={{ lg: 4, md: 4, xs: 12 }}>
          <Grid height="74px" container columnSpacing={1} size={{ lg: 12, md: 12, xs: 12 }}>
            <Grid
              size={{ lg: 6, md: 6, xs: 6, }}
            >
              <InputControl
                control={control}
                label="Data de lancamento de"
                name="dataEmissaoInicio"
                type="date"
              />
            </Grid>
            <Grid
              size={{ lg: 6, md: 6, xs: 6, }}
            >
              <InputControl
                control={control}
                label="até"
                name="dataEmissaoFim"
                type="date"
              />
            </Grid>
          </Grid>
          <Grid height="74px" container columnSpacing={1} size={{ lg: 12, md: 12, xs: 12 }}>
            <Grid
              size={{ lg: 6, md: 6, xs: 6, }}
            >
              <InputControl
                control={control}
                label="Data de Vigência de"
                name="dataVigenciaIni"
                type="date"
              />
            </Grid>
            <Grid
              size={{ lg: 6, md: 6, xs: 6, }}
            >
              <InputControl
                control={control}
                label="até"
                name="dataVigenciaFim"
                type="date"
              />
            </Grid>
          </Grid>
          <Grid container columnSpacing={1} size={{ lg: 12, md: 12, xs: 12 }}>
            <Grid
              size={{ lg: 6, md: 6, xs: 12, }}
            >
              <InputControl
                control={control}
                label="Proposta Origem"
                name="propostaIdOrigem"
              />
            </Grid>
            <Grid
              size={{ lg: 6, md: 6, xs: 12, }}
            >
              <InputControl
                control={control}
                label="Checklist Origem"
                name="checklistOrigem"
              />
            </Grid>
          </Grid>
          <Grid container columnSpacing={1} size={{ lg: 12, md: 12, xs: 12, }}>
            <Grid
              size={{ lg: 6, md: 6, xs: 12, }}
            >
              <AutocompleteControl
                control={control}
                label="Filial"
                name="estabelecimentoId"
                options={filiais}
                getOptionLabel={(op) => (op?.label != null ? String(op.label) : "")}
              />
            </Grid>
            <Grid
              size={{ lg: 6, md: 6, xs: 12, }}
            >
              <InputControl control={control} label="Licit. Lab" name="licitLab" />
            </Grid>
          </Grid>
        </Grid>
        <Grid size={{ lg: 2, md: 2, xs: 12 }}>
          <Grid
            size={{ lg: 12, md: 12, xs: 12, }}
          >
            <InputControl
              control={control}
              label="Contrato/Licitação"
              name="contratoLicitacaoId"
            />
          </Grid>
          <Grid
            size={{ lg: 12, md: 12, xs: 12, }}
          >
            <AutocompleteControl
              control={control}
              label="Status do Contrato"
              name="contratoStatusId"
              options={contratoStatus}
            />
          </Grid>
          <Grid
            size={{ lg: 12, md: 12, xs: 12, }}
          >
            <InputControl control={control} label="CNPJ" name="clienteCNPJ" />
          </Grid>
        </Grid>
        <Grid size={{ lg: 2, md: 2, xs: 12 }}>
          <Grid
            size={{ lg: 12, md: 12, xs: 12, }}
          >
            <AutocompleteControl
              control={control}
              label="Laboratório"
              name="fabricanteId"
              options={fabricantes}
              alwaysSelectedAtTheTop
              getOptionLabel={(op) => (op?.label != null ? String(op.label) : "")}
              renderOption={(props, option) =>
                renderGenericOption(props, option, fabricantesSelecionados)
              }
              multiple
            />
          </Grid>
          <Grid
            size={{ lg: 12, md: 12, xs: 12, }}
          >
            <AutocompleteControl
              control={control}
              name="itemId"
              label="Produto"
              options={produtos || []}
              multiple
            />
          </Grid>
          <Grid
            size={{ lg: 12, md: 12, xs: 12, }}
          >
            <InputControl
              control={control}
              label="Razão Social"
              name="clienteRazaoSocial"
            />
          </Grid>
        </Grid>
        <Grid size={{ lg: 2, md: 2, xs: 12 }}>
          <Grid
            size={{ lg: 12, md: 12, xs: 12, }}
          >
            <AutocompleteControl
              control={control}
              label="Modalidade"
              name="modalidadeId"
              options={modalidades}
              alwaysSelectedAtTheTop
              getOptionLabel={(op) => (op?.label != null ? String(op.label) : "")}
              renderOption={(props, option) =>
                renderGenericOption(props, option, modalidadesSelecionadas)
              }
              multiple
            />
          </Grid>
          <Grid
            size={{ lg: 12, md: 12, xs: 12, }}
          >
            <AutocompleteControl
              control={control}
              label="UF do Cliente"
              name="ufCliente"
              options={ufsCliente}
              alwaysSelectedAtTheTop
              getOptionLabel={(op) => (op?.label != null ? String(op.label) : "")}
              renderOption={(props, option) =>
                renderGenericOption(props, option, ufClienteSelecionados)
              }
              multiple
            />
          </Grid>
        </Grid>
        <Grid size={{ lg: 2, md: 2, xs: 12 }}>
          <Grid
            size={{ lg: 12, md: 12, xs: 12, }}
          >
            <AutocompleteControl
              control={control}
              label="Status Lab"
              name="statusLab"
              options={STATUS_LAB}
              alwaysSelectedAtTheTop
              getOptionLabel={(op) => (op?.label != null ? String(op.label) : "")}
              renderOption={(props, option) =>
                renderGenericOption(props, option, statusLabSelecionadas)
              }
              multiple
            />
          </Grid>
          <Grid
            size={{ lg: 12, md: 12, xs: 12, }}
          >
            <AutocompleteControl
              control={control}
              label="Representante"
              name="representanteId"
              options={representantes}
              alwaysSelectedAtTheTop
              getOptionLabel={(op) => (op?.label != null ? String(op.label) : "")}
              renderOption={(props, option) =>
                renderGenericOption(props, option, representantesSelecionados)
              }
              multiple
            />
          </Grid>
        </Grid>
      </Grid>
    );
  }

  function renderSingleFilter() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
        <Grid
          size={{
            lg: 2,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Data de lancamento de"
            name="dataEmissaoInicio"
            type="date"
          />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="até"
            name="dataEmissaoFim"
            type="date"
          />
        </Grid>

        <Grid
          size={{
            lg: 2,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Data de Vigência de"
            name="dataVigenciaIni"
            type="date"
          />
        </Grid>
        <Grid
          size={{
            lg: 2,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="até"
            name="dataVigenciaFim"
            type="date"
          />
        </Grid>

        {!isSmallScreen && (
          <>
            <Grid
              size={{
                lg: 2,
                md: 3,
                xs: 12,
              }}
            >
              <InputControl
                control={control}
                label="Contrato/Licitação"
                name="contratoLicitacaoId"
              />
            </Grid>
            <Grid
              size={{
                lg: 2,
                md: 3,
                xs: 12,
              }}
            >
              <AutocompleteControl
                control={control}
                label="Status do Contrato"
                name="contratoStatusId"
                options={contratoStatus}
              />
            </Grid>
          </>
        )}
      </Grid>
    );
  }

  function renderHeaderButtons() {
    return (
      <>
        <Link to="/contrato/novo">
          <Button variant="contained" color="primary" startIcon={<RiAddFill />}>
            Novo
          </Button>
        </Link>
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
            <AgTable<ContratoApiList>
              columnDefs={getTableColumns()}
              rowData={dataContratos}
              totalCount={count}
              paginationType="infinite"
              onGetData={handleGetData}
              pageSize={pageSize}
              loading={loadingContratos}
              page={currentPage}
              autoFireFirstTime={false}
              height={height}
              width={width}
              minHeight={height}
            />
          )}
        </AutoSizer>
      </Stack>
    </Stack>
  );
}
