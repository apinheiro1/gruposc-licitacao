import { Stack } from "@mui/system";
import {
  Button,
  CardFilter,
  InputControl,
  AutocompleteControl,
  SelectOptionType,
  AgTable,
  AgColDef,
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import { Chip, Grid2 as Grid, IconButton } from "@mui/material";
import { PiDownloadSimple } from "react-icons/pi";
import { RiAddFill } from "react-icons/ri";
import { FaCircle } from "react-icons/fa";
import { BsHandThumbsUpFill, BsHandThumbsDownFill } from "react-icons/bs";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";

import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { AprovarEmpenhoStatus } from "../../constants/AprovarEmpenhoConstants";
import StatusService from "../../services/StatusService";
import EstabelecimentoService from "../../services/EstabelecimentoService";
import FabricanteService from "../../services/FabricanteService";
import RepresentanteService from "../../services/RepresentanteService";
import {
  AprovarEmpenhoApiList,
  AprovarEmpenhoFilterForm,
} from "../../types/AprovarEmpenhoTypes";
import AprovarEmpenhoService from "../../services/AprovarEmpenhoService";
import AutoSizer from "react-virtualized-auto-sizer";
import { LogAprovarEmpenho } from "./LogAprovarEmpenho";

const STATUS_APROVAR_EMPENHO = Object.values(AprovarEmpenhoStatus).reduce(
  (acc, item) => {
    acc[item.value] = item.label;
    return acc;
  },
  {}
);

const defaultFilters: AprovarEmpenhoFilterForm = {
  empenhoSituacao: [],
};

export function AprovarEmpenhoList() {
  useDispatchRouteChangeEvent({ data: { title: "Aprovar Empenho" } });

  const [data, setData] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [count, setCount] = useState(0);
  const [logIndex, setLogIndex] = useState(-1);
  const pageSize = 50;

  const { control, handleSubmit, reset, watch } =
    useForm<AprovarEmpenhoFilterForm>({
      defaultValues: defaultFilters,
    });

  const [filters, setFilters] =
    useState<AprovarEmpenhoFilterForm>(defaultFilters);

  const { data: estabelecimentos } = useQuery<SelectOptionType[]>({
    queryKey: ["estabelecimento"],
    queryFn: () =>
      EstabelecimentoService.list().then((data) =>
        data.map((item) => ({
          label: item.descricao,
          value: item.id,
        }))
      ),
  });

  const { data: fabricantes } = useQuery<SelectOptionType[]>({
    queryKey: ["fabricantes"],
    queryFn: () =>
      FabricanteService.list().then((data) =>
        data.map((item, index) => ({
          label: item.fabricanteNome,
          value: index,
        }))
      ),
  });

  const { data: representantes } = useQuery<SelectOptionType[]>({
    queryKey: ["representante"],
    queryFn: () =>
      RepresentanteService.list().then((data) =>
        data.map((item) => ({
          label: item.representanteNome,
          value: item.representanteId,
        }))
      ),
  });

  useEffect(() => {
    handleGetData(1);
    setData([]);
    setCount(0);
  }, [filters]);

  async function handleGetData(page: number) {
    setLoadingData(true);

    try {
      const response = await AprovarEmpenhoService.list();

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
      console.log("erro handleGetData", e);
    }
  }

  function getTableColumns() {
    const columns: AgColDef<AprovarEmpenhoApiList, any>[] = [
      { field: "clienteIdERP", headerName: "Cód. Cliente ERP" },
      { field: "clienteRazaoSocial", headerName: "Razão Social" },
      { field: "empenhoData", headerName: "Data do Empenho" },
      { field: "empenhoDocumento", headerName: "Empenho/Documento" },
      { field: "empenhoCodigoId", headerName: "Código" },
      { field: "itemDescricao", headerName: "Descrição" },
      { field: "clienteEndereco", headerName: "Endereço de Entrega" },
      { field: "empenhoItemQtd", headerName: "Quantidade" },
      { field: "contratoLicitacaoId", headerName: "Contrato/Licitação" },
      { field: "empenhoItemQtdeValor", headerName: "Valor" },
      { field: "empenhoItemQtdeValor", headerName: "Valor Total" },
      { field: "usuarioName", headerName: "Usuário" },
      {
        field: "empenhoSituacao",
        headerName: "Status",
        cellRenderer: ({ data: row }) => {
          const label = STATUS_APROVAR_EMPENHO[row.empenhoSituacao];
          let icon;

          if (
            row.empenhoSituacao ===
            AprovarEmpenhoStatus.aguardandoAprovacao.value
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

      { field: "usuarioAprovadorName", headerName: "Usuário Aprovador" },
      { field: "empenhoMotivoAprovacao", headerName: "Descrição/Motivo" },
      { field: "empenhoDataAprovacao", headerName: "Data Aprov/Repro" },
      { field: "clienteTipoCredito", headerName: "Tipo Crédito" },
      {
        field: "itemId",
        headerName: "Aprovar",
        cellRenderer: ({ data: row }) => (
          <Stack
            direction="row"
            gap="4px"
            justifyContent="center"
            alignItems="center"
          >
            <IconButton>
              <BsHandThumbsUpFill />
            </IconButton>
          </Stack>
        ),
      },
      {
        field: "itemId",
        headerName: "Reprovar",
        cellRenderer: ({ data: row }) => (
          <Stack
            direction="row"
            gap="4px"
            justifyContent="center"
            alignItems="center"
          >
            <IconButton>
              <BsHandThumbsDownFill />
            </IconButton>
          </Stack>
        ),
      },
      {
        field: "itemId",
        headerName: "Log",
        cellRenderer: ({ data: row, node: { rowIndex } }) => {
          if (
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

    return columns;
  }

  function handleClear() {
    reset({ ...defaultFilters });
    setFilters(defaultFilters);
  }

  function handleSearch(data: AprovarEmpenhoFilterForm) {
    setFilters(data);
  }

  function handleCloseLog() {
    setLogIndex(-1);
  }
  function handleOpenLog(index: number) {
    setLogIndex(index);
  }

  function renderSingleFilter() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Data do Empenho de"
            name="filtroPeriodoDe"
            type="date"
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
            label="até"
            name="filtroPeriodoAte"
            type="date"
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
          <AutocompleteControl
            control={control}
            label="Status"
            name="empenhoSituacao"
            options={Object.values(AprovarEmpenhoStatus)}
            getOptionLabel={(op) => op.label ?? ""}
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
            name="estabelecimentoId"
            options={estabelecimentos}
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
            label="Laboratório"
            name="fabricanteNome"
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
          <AutocompleteControl
            control={control}
            label="Representante"
            name="representante"
            options={representantes}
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
        <Button
          variant="contained"
          color="secondary"
          startIcon={<PiDownloadSimple />}
        >
          Exportar
        </Button>
        <Link to="/checklist/novo">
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
        singleFilter={renderSingleFilter()}
      />

      <Stack flexGrow={1}>
        <AutoSizer>
          {({ height, width }) => (
            <AgTable<AprovarEmpenhoApiList>
              columnDefs={getTableColumns()}
              rowData={data}
              totalCount={count}
              paginationType="infinite"
              onGetData={handleGetData}
              pageSize={pageSize}
              loading={loadingData}
              page={currentPage}
              autoFireFirstTime={false}
              height={height}
              width={width}
            />
          )}
        </AutoSizer>
      </Stack>

      <LogAprovarEmpenho
        item={data[logIndex] ?? null}
        onClose={handleCloseLog}
      />
    </Stack>
  );
}
