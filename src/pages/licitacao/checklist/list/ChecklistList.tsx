import { Stack } from "@mui/system";
import {
  Button,
  CardFilter,
  InputControl,
  Table,
  AutocompleteControl,
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import { Chip, Grid2 as Grid, IconButton } from "@mui/material";
import {
  PiDownloadSimple,
  PiPencilSimple,
} from "react-icons/pi";
import { RiAddFill } from "react-icons/ri";
import { MdDelete } from "react-icons/md";
import { FaCircle } from "react-icons/fa";

import {
  ChecklistApiList,
  ChecklistFilterForm,
  ChecklistTypesUtils,
} from "../../types/ChecklistTypes";
import {
  ChecklistStatus,
  EstadosBrasil,
} from "../../constants/ChecklistConstants";
import ProdutoService from "../../services/ProdutoService";
import ModalidadeService from "../../services/ModalidadeService";
import FabricanteService from "../../services/FabricanteService";
import { SelectOptionType } from "gruposc-ui/dist/components/Select/Select";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import ChecklistService from "../../services/ChecklistService";
import { TableColumnDef } from "gruposc-ui/dist/components/Table/Table";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import dayjs from "dayjs";
import { Link } from "react-router";

const STATUS_CHECKLIST = Object.values(ChecklistStatus).reduce((acc, item) => {
  acc[item.value] = item.label;
  return acc;
}, {});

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

export function ChecklistList() {
  useDispatchRouteChangeEvent({ data: { title: "Checklists" } });

  const { control, handleSubmit, reset } = useForm<ChecklistFilterForm>({
    defaultValues: defaultFilters,
  });

  const [filters, setFilters] =
    useState<Partial<ChecklistFilterForm>>(defaultFilters);

  const {
    data,
    isLoading: isLoadingData,
    error: errorData,
  } = useQuery<ChecklistApiList[]>({
    queryKey: ["checklist", filters],
    queryFn: () =>
      ChecklistService.list(ChecklistTypesUtils.toApiFilter(filters)),
  });

  const { data: produtos } = useQuery<SelectOptionType[]>({
    queryKey: ["produtos"],
    queryFn: () =>
      ProdutoService.list().then((data) =>
        data.map((item) => ({ label: item.itemDescricao, value: item.itemId }))
      ),
  });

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

  function getTableColumns() {
    const columns: TableColumnDef<ChecklistApiList>[] = [
      { field: "cod", name: "Cód. Checklist" },
      { field: "razao", name: "Razão Social" },
      { field: "clienteCNPJ", name: "CNPJ" },
      {
        field: "status",
        name: "Status",
        formatter: (row): React.JSX.Element => {
          const label = STATUS_CHECKLIST[row.status];
          let icon;

          if (row.status === ChecklistStatus.inicial.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.status === ChecklistStatus.liberado.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-success-main)"
                height="fill"
              />
            );
          }
          if (row.status === ChecklistStatus.naoParticipamos.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.status === ChecklistStatus.negado.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-error-600)"
                height="fill"
              />
            );
          }
          if (row.status === ChecklistStatus.proposta.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-success-main)"
                height="fill"
              />
            );
          }
          if (row.status === ChecklistStatus.solicitado.value) {
            icon = (
              <FaCircle
                size={14}
                color="var(--mui-palette-neutral-800)"
                height="fill"
              />
            );
          }
          if (row.status === ChecklistStatus.suspenso.value) {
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
        field: "checkListId",
        name: "Actions",
        width: '120px',
        formatter: (row): React.JSX.Element => (
          <Stack direction="row" gap="4px">
            <Link to={`/checklist/${row.checkListId}/edit`}>
              <IconButton>
                <PiPencilSimple />
              </IconButton>
            </Link>
            <IconButton>
              <MdDelete />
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
      <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Data de criação de"
            name="dataCriacaoDe"
            type="date"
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
            label="até"
            name="dataCriacaoAte"
            type="date"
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
            label="Código do checklist"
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
          <InputControl
            control={control}
            label="Código Edital (Pregão)"
            name="edital"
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
            label="Modalidade"
            name="modalidade"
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
          <InputControl
            control={control}
            label="Responsável Captação"
            name="respCaptacao"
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
            label="Data de abertura de"
            name="dataAberturaDe"
            type="date"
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
            label="até"
            name="dataAberturaAte"
            type="date"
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
            label="Responsável Autorização"
            name="respProcessos"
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
            label="Status"
            name="status"
            multiple
            options={Object.values(ChecklistStatus)}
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
            label="Cliente/Razão Social"
            name="razaoSocial"
          />
        </Grid>

        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl control={control} label="Cliente/CNPJ" name="cnpj" />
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
            label="UF"
            name="uf"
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
          <AutocompleteControl
            control={control}
            label="Produto"
            name="produto"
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
            label="Fabricante"
            name="fabricante"
            options={fabricantes}
          />
        </Grid>
      </Grid>
    );
  }

  function renderSingleFilter() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Data de criação de"
            name="dataCriacaoDe"
            type="date"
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
            label="até"
            name="dataCriacaoAte"
            type="date"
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
            label="Código do checklist"
            name="checkListId"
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
        <Button variant="contained" color="primary" startIcon={<RiAddFill />}>
          Novo
        </Button>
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
        allFilters={renderAllFilters()}
        singleFilter={renderSingleFilter()}
      />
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
