import { Stack } from "@mui/system";
import { Card, CardFilter, InputControl, SelectControl, Table } from "gruposc-ui";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { MockTable } from "./Table.mock";
import { Box, Grid2 as Grid } from "@mui/material";
import { useEffect, useState } from "react";
import { ChecklistType } from "../../types/ChecklistTypes";
import ChecklistService from "../../services/ChecklistService";

export function ChecklistList() {
  const { id } = useParams();
  const { control } = useForm();
  const [data, setData] = useState<ChecklistType[]>([])

  useEffect(() => {
    ChecklistService.list().then(response => {
      console.log(response);
      
      return response;
    }).catch((error) => {
      console.log(error)
    })
  }, [])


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
          <InputControl
            control={control}
            label="Modalidade"
            name="modalidade"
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
            options={[
              { value: 1, label: "Ativo" },
              { value: 2, label: "Inativo" },
            ]}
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
          <InputControl
            control={control}
            label="UF"
            name="uf"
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
            label="Produto"
            name="product"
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
            label="Fabricante"
            name="manufacturer"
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
    return <></>;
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
