import { Grid, Stack } from "@mui/system";
import { CardFilter, InputControl, SelectControl, Table } from "gruposc-ui";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { MockTable } from "./Table.mock";
import { appConfig } from '@gruposc/env'

export function ChecklistList() {
  const { id } = useParams();
  const { control } = useForm();

  console.log(appConfig);

  function handleClear() {}

  function handleSearch() {}

  function renderAllFilters() {
    return (
      <Grid container spacing={1} flexGrow={1}>
        <Grid
          size={{
            md: 4,
            xs: 12,
          }}
        >
          <InputControl control={control} label="Código do checklist" name="cod_checklist" />
        </Grid>
        <Grid
          size={{
            md: 4,
            xs: 12,
          }}
        >
          <InputControl control={control} label="Código Edital (Pregão)" name="cod_edital" />
        </Grid>
        <Grid
          size={{
            md: 4,
            xs: 12,
          }}
        >
          <InputControl control={control} label="Modalidade" name="modalidade" />
        </Grid>
        <Grid
          size={{
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Dia entrada"
            name="datein"
            type="date"
          />
        </Grid>
        <Grid
          size={{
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
    <Stack direction="column" flexGrow={1} gap={'14px'}>
      <Stack>
        <CardFilter
          title="Filtros"
          onClear={handleClear}
          onSearch={handleSearch}
          headerButtons={renderHeaderButtons()}
          allFilters={renderAllFilters()}
          singleFilter={renderSingleFilter()}
        />
      </Stack>
      <Stack>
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
    </Stack>
  );
}
