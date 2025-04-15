import { Stack } from "@mui/system";
import {
  Button,
  CardFilter,
  InputControl,
  Table,
  AutocompleteControl,
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import { Grid2 as Grid } from "@mui/material";
import { PiDownloadSimple } from "react-icons/pi";
import { RiAddFill } from "react-icons/ri";
import { ChecklistApiList } from "../../types/ChecklistTypes";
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

type FormFilter = {
  cod_checklist: string;
  cod_edital: string;
  modalidade: [];
  create_at_start: string;
  create_at_end: string;
  responsible_capture: string;
  oppened_at_start: string;
  oppened_at_end: string;
  responsible_process: string;
  status: [];
  cliente_social_reason: string;
  cliente_cnpj: string;
  uf: [];
  product: string;
  manufacturer: string;
  search: string;
};

const STATUS_CHECKLIST = Object.values(ChecklistStatus).reduce((acc, item) => {
  acc[item.value] = item.label;
  return acc;
}, {});

export function ChecklistList() {
  useDispatchRouteChangeEvent({ data: { title: "Checklists" } });
  const { control, handleSubmit } = useForm<FormFilter>({
    defaultValues: {
      status: [],
      uf: [],
      modalidade: [],
    },
  });

  const {
    data,
    isLoading: isLoadingData,
    error: errorData,
  } = useQuery<ChecklistApiList[]>({
    queryKey: ["checklist"],
    queryFn: () =>
      ChecklistService.list({
        dataCriacaoDe: "2025-03-03",
        dataCriacaoAte: "2025-03-11",
      }),
  });

  const {
    data: produtos,
    isLoading: isLoadingProdutos,
    error: errorProdutos,
  } = useQuery<SelectOptionType[]>({
    queryKey: ["produtos"],
    queryFn: () =>
      ProdutoService.list().then((data) =>
        data.map((item) => ({ label: item.itemDescricao, value: item.itemId }))
      ),
  });

  const {
    data: modalidades,
    isLoading: isLoadingModalidades,
    error: errorModalidades,
  } = useQuery<SelectOptionType[]>({
    queryKey: ["modalidades"],
    queryFn: () =>
      ModalidadeService.list().then((data) =>
        data.map((item) => ({
          label: item.modalidadeLicitacaoDescricao,
          value: item.modalidadeLicitacaoId,
        }))
      ),
  });

  const {
    data: fabricantes,
    isLoading: isLoadingFabricantes,
    error: errorFabricantes,
  } = useQuery<SelectOptionType[]>({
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
        formatter: (row) => STATUS_CHECKLIST[row.status],
      },
    ];

    return columns;
  }

  function handleClear() {}

  function handleSearch() {}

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
            label="Código do checklist"
            name="cod_checklist"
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
            name="cod_edital"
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
            label="Data de criação de"
            name="create_at_start"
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
            name="create_at_end"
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
            label="Responsável Captação"
            name="responsible_capture"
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
            name="oppened_at_start"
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
            name="oppened_at_end"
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
            label="Responsável Captação"
            name="responsible_process"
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
            name="cliente_social_reason"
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
            label="Cliente/CNPJ"
            name="cliente_cnpj"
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
            name="product"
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
            name="manufacturer"
            options={fabricantes}
          />
        </Grid>
      </Grid>
    );
  }

  function renderSingleFilter() {
    return (
      <InputControl
        control={control}
        label="Buscar em todos os campos por"
        name="search"
      />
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
        onSearch={handleSearch}
        headerButtons={renderHeaderButtons()}
        allFilters={renderAllFilters()}
        singleFilter={renderSingleFilter()}
        // onChangeFilterType={setFilterType}
      />
      <Table
        rows={data}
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
