import { Stack } from "@mui/system";
import {
  Button,
  Card,
  CardFilter,
  InputControl,
  SelectControl,
  Table,
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { MockTable } from "./Table.mock";
import { Box, Grid2 as Grid } from "@mui/material";
import { PiDownloadSimple } from "react-icons/pi";
import { RiAddFill } from "react-icons/ri";
import { useEffect, useState } from "react";
import { ChecklistType } from "../../types/ChecklistTypes";
import ChecklistService from "../../services/ChecklistService";
import {
  ChecklistStatus,
  EstadosBrasil,
} from "../../constants/ChecklistConstants";
import { ProdutoApiList } from "../../types/ProdutoTypes";
import { ModalidadeApiList } from "../../types/ModalidadeTypes";
import { FabricanteApiList } from "../../types/FabricanteTypes";
import ProdutoService from "../../services/ProdutoService";
import ModalidadeService from "../../services/ModalidadeService";
import FabricanteService from "../../services/FabricanteService";
import { SelectOptionType } from "gruposc-ui/dist/components/Select/Select";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";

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

export function ChecklistList() {
  useDispatchRouteChangeEvent({ data: { title: "Checklists" } });
  const { id } = useParams();
  const { control, handleSubmit } = useForm<FormFilter>({
    defaultValues: {
      status: [],
      uf: [],
      modalidade: [],
    },
  });
  const [data, setData] = useState<ChecklistType[]>([]);
  const [produtos, setProdutos] = useState<SelectOptionType[]>([]);
  const [modalidades, setModalidades] = useState<SelectOptionType[]>([]);
  const [fabricantes, setFabricantes] = useState<SelectOptionType[]>([]);

  useEffect(() => {
    // ChecklistService.list()
    //   .then((response) => {
    //     console.log(response);

    //     return response;
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });

    getProdutos();
    getModalidades();
    getFabricantes();
  }, []);

  function getProdutos() {
    ProdutoService.list().then((response) => {
      const { data }: { data: ProdutoApiList[] } = response;

      setProdutos(
        data.map((item) => ({ label: item.itemDescricao, value: item.itemId }))
      );
      return response;
    });
  }

  function getModalidades() {
    ModalidadeService.list().then((response) => {
      const { data }: { data: ModalidadeApiList[] } = response;

      setModalidades(
        data.map((item) => ({
          label: item.modalidadeLicitacaoDescricao,
          value: item.modalidadeLicitacaoId,
        }))
      );
      return response;
    });
  }

  function getFabricantes() {
    FabricanteService.list().then((response) => {
      const { data }: { data: FabricanteApiList[] } = response;

      setFabricantes(
        data.map((item) => ({
          label: item.fabricanteNome,
          value: item.fabricanteId,
        }))
      );
      return response;
    });
  }

  // console.log(appConfig);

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
          <SelectControl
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
          <SelectControl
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
          <SelectControl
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
          <SelectControl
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
          <SelectControl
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
          // startIcon={<PiDownloadSimple />}
        >
          Exportar
        </Button>
        <Button variant="contained" color="primary" 
        // startIcon={<RiAddFill />}
        >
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
      />
      <Table
        rows={MockTable.customers}
        columns={MockTable.columns}
        selectable={false}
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
