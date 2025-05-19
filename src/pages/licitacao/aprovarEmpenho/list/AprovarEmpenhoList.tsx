import { Stack } from "@mui/system";
import {
  Button,
  CardFilter,
  InputControl,
  Table,
  AutocompleteControl,
  SelectOptionType,
  TableColumnDef,
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import { Chip, Grid2 as Grid, IconButton, Tab, Tabs } from "@mui/material";
import { PiDownloadSimple, PiPencilSimple } from "react-icons/pi";
import { RiAddFill } from "react-icons/ri";
import { MdDelete, MdHistory, MdPendingActions } from "react-icons/md";
import { FaCircle } from "react-icons/fa";

import {
  ChecklistApiList,
  ChecklistFilterForm,
  ChecklistTypesUtils,
} from "../../checklist/types/ChecklistTypes";
import {
  ChecklistStatus,
  EstadosBrasil,
} from "../../checklist/constants/ChecklistConstants";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import ChecklistService from "../../checklist/services/ChecklistService";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import dayjs from "dayjs";
import { Link } from "react-router";
import { AprovarEmpenhoStatus } from "../constants/AprovarEmpenhoConstants";
import StatusService from "../services/StatusService";
import EstabelecimentoService from "../services/EstabelecimentoService";
import FabricanteService from "../services/FabricanteService";
import RepresentanteService from "../services/RepresentanteService";
import { AprovarEmpenhoApiList } from "../types/AprovarEmpenhoTypes";
import AprovarEmpenhoService from "../services/AprovarEmpenhoService";

const STATUS_APROVAR_EMPENHO = Object.values(AprovarEmpenhoStatus).reduce(
  (acc, item) => {
    acc[item.value] = item.label;
    return acc;
  },
  {}
);

const defaultFilters: Partial<ChecklistFilterForm> = {
  checkListId: "",
  edital: "",
  modalidade: [],
  dataCriacaoDe: dayjs().subtract(3, "month").format("YYYY-MM-DD"),
  dataCriacaoAte: dayjs().format("YYYY-MM-DD"),
  respCaptacao: "",
  dataAberturaDe: "",
  dataAberturaAte: "",
  respProcessos: "",
  status: [],
  razaoSocial: "",
  cnpj: "",
  uf: [],
  produto: null,
  fabricante: null,
};

export function AprovarEmpenhoList() {
  useDispatchRouteChangeEvent({ data: { title: "Aprovar Empenho" } });

  const { control, handleSubmit, reset } = useForm<ChecklistFilterForm>({
    defaultValues: defaultFilters,
  });

  const [filters, setFilters] =
    useState<Partial<ChecklistFilterForm>>(defaultFilters);

  const {
    data,
    isLoading: isLoadingData,
    error: errorData,
  } = useQuery<AprovarEmpenhoApiList[]>({
    queryKey: ["AprovarEmpenho", filters],
    queryFn: () => AprovarEmpenhoService.list(),
    // AprovarEmpenhoService.list(ChecklistTypesUtils.toApiFilter(filters)),
  });

  // const { data: status } = useQuery<SelectOptionType[]>({
  //   queryKey: ["status"],
  //   queryFn: () =>
  //     StatusService.list().then((data) =>
  //       data.map((item) => ({ label: item.empenhoGradeSituacaoDescricao, value: item.empenhoGradeSituacaoId }))
  //     ),
  // });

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

  function getTableColumns() {
    const columns: TableColumnDef<AprovarEmpenhoApiList>[] = [
      { field: "clienteIdERP", name: "Cód. Cliente ERP" },
      { field: "clienteRazaoSocial", name: "Razão Social" },
      { field: "empenhoData", name: "Data" },
      {
        field: "empenhoSituacao",
        name: "Status",
        formatter: (row): React.JSX.Element => {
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
      // {
      //   field: "itemId",
      //   name: "Actions",
      //   width: "120px",
      //   formatter: (row): React.JSX.Element => (
      //     <Stack direction="row" gap="4px">
      //       <Link to={`/checklist/${row.checkListId}/edit`}>
      //         <IconButton>
      //           <PiPencilSimple />
      //         </IconButton>
      //       </Link>
      //       <IconButton>
      //         <MdDelete />
      //       </IconButton>
      //     </Stack>
      //   ),
      // },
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
            name="dataCriacaoDe"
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
            name="dataCriacaoAte"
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
            name="checkListId"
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
            name="status"
            options={Object.values(AprovarEmpenhoStatus)}
            getOptionLabel={(op) => op.label ?? ""}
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
            name="checkListId"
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
            name="checkListId"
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
            name="checkListId"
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
          <InputControl control={control} label="Contrato" name="checkListId" />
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
            name="checkListId"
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
          <InputControl control={control} label="Empenho" name="checkListId" />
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
    <Stack direction="column" flexGrow={1} flexBasis={0} gap={"14px"}>
      <CardFilter
        title="Filtros"
        onClear={handleClear}
        onSearch={handleSubmit(handleSearch)}
        headerButtons={renderHeaderButtons()}
        singleFilter={renderSingleFilter()}
      />
      <Tabs value={"pendentes"} variant="scrollable">
        <Tab
          icon={<MdPendingActions size="20px" />}
          iconPosition="start"
          key="pendentes"
          label="Aprovações Pendentes"
          sx={{ minHeight: "auto" }}
          tabIndex={0}
          value="pendentes"
        />
        <Tab
          icon={<MdHistory size="20px" />}
          iconPosition="start"
          key="historico"
          label="Histórico de Aprovações"
          sx={{ minHeight: "auto" }}
          tabIndex={1}
          value="historico"
        />
      </Tabs>
      <Table
        rows={data ?? []}
        columns={getTableColumns()}
        selectable={false}
        isLoading={isLoadingData}
        pagination={{
          count: 100,
          page: 1,
          rowsPerPage: 10,
          rowsPerPageOptions: [10, 20, 50, 100],
          onPageChange: (page) => console.log("onPageChange", page),
          onRowsPerPageChange: (perPage) =>
            console.log("onRowsPerPageChange", perPage),
        }}
      />
    </Stack>
  );
}
