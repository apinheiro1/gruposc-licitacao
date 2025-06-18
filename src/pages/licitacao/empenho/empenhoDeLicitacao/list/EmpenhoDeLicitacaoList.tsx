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
import { EmpenhoApiList, EmpenhoFilterForm } from "../../types/EmpenhoTypes";
import EmpenhoService from "../../services/EmpenhoService";
import AutoSizer from "react-virtualized-auto-sizer";
import { EmpenhoStatus, FinanceiroStatus } from "../../constants/EmpenhoConstants";
import FilialService from "../../services/FilialService";
import { EstadosBrasil } from "@/globalTypes/EstadosDoBrasilConstants";

const STATUS_APROVAR_EMPENHO = Object.values(AprovarEmpenhoStatus).reduce(
  (acc, item) => {
    acc[item.value] = item.label;
    return acc;
  },
  {}
);

const STATUS_EMPENHO = Object.values(EmpenhoStatus);
const STATUS_FINANCEIRO = Object.values(FinanceiroStatus);

const defaultFilters: EmpenhoFilterForm = {
  empenhoStatusIds: [],
  empenhoSituacoes: [],
  fabricanteIds: [],
  itemIds: [],
  clienteIdsERP: [],
  representanteIds: [],
  modalidadeIds: [],
  ufsFaturamento: [],
};

export function EmpenhoDeLicitacaoList() {
  useDispatchRouteChangeEvent({ data: { title: "Empenhos" } });

  const [data, setData] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [count, setCount] = useState(0);
  const [logIndex, setLogIndex] = useState(-1);
  const pageSize = 50;

  const { control, handleSubmit, reset, watch } = useForm<EmpenhoFilterForm>({
    defaultValues: defaultFilters,
  });

  const [filters, setFilters] = useState<EmpenhoFilterForm>(defaultFilters);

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

  const { data: filiais } = useQuery<SelectOptionType[]>({
    queryKey: ["filiais"],
    queryFn: () =>
      FilialService.list().then((data) =>
        data.map((item, index) => ({
          label: item.fabricanteNome,
          value: index,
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
      const response = await EmpenhoService.list();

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
    const columns: AgColDef<EmpenhoApiList, any>[] = [
      { field: "contratoLicitacaoId", headerName: "Contrato/Licitação" },
      { field: "empenhoCodigoId", headerName: "Empenho/Documento" },
      { field: "clienteCnpjFaturamento", headerName: "CNPJ de faturamento" },
      { field: "ufFaturamento", headerName: "UF faturamento" },
      { field: "estabelecimentoId", headerName: "Filial" },
      { field: "empenhoSituacao", headerName: "Status do empenho" },
      { field: "clienteId", headerName: "Status financeiro" },
      { field: "empenhoData", headerName: "Data do empenho" },
      { field: "empenhoDataEmissao", headerName: "Data de lançamento" },
      { field: "empenhoDataLimiteEntrega", headerName: "Data limite entrega" },
      { field: "usuarioId", headerName: "Emissor" },
      {
        field: "empenhoCodigoId",
        headerName: "OC",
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
        field: "empenhoCodigoId",
        headerName: "",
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
    ];

    return columns;
  }

  function handleClear() {
    reset({ ...defaultFilters });
    setFilters(defaultFilters);
  }

  function handleSearch(data: EmpenhoFilterForm) {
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
            label="Data de lançamento de"
            name="dataInicio"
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
            name="dataFim"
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
            label="Contrato"
            name="contratoLicitacaoId"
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
            label="Empenho"
            name="empenhoCodigoId"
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
            label="Status do empenho"
            name="empenhoSituacoes"
            options={STATUS_EMPENHO}
            multiple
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
            label="Status financeiro"
            name="empenhoSituacoes"
            options={STATUS_FINANCEIRO}
            multiple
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
            label="Filial"
            name="empenhoSituacao"
            options={Object.values(AprovarEmpenhoStatus)}
            getOptionLabel={(op) => op.label ?? ""}
            multiple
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
            label="UF Faturamento"
            name="ufsFaturamento"
            options={Object.values(EstadosBrasil)}
            multiple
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
            label="OC"
            name="ordemCompraNumero"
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
            label="ID ERP Cliente"
            name="clienteIdsERP"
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
            label="Razão Social"
            name="clienteRazaoSocial"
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
            label="CNPJ de Faturamento"
            name="clienteCNPJ"
          />
        </Grid>

        {/*<Grid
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
        </Grid> */}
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
            <AgTable<EmpenhoApiList>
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
    </Stack>
  );
}
