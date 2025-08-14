import { Stack } from "@mui/material"
import { Grid } from '@mui/system'
import dayjs from "dayjs"
import { AgColDef, AgTable, CardFilter, InputControl, Modal, SelectControl } from "gruposc-ui"
import { useState } from "react"
import { useForm } from 'react-hook-form'
import AutoSizer from "react-virtualized-auto-sizer"

interface EmpenhoCNPJProps {
  open: boolean;
  onClose: () => void;
}

const defaultFilters: any = {
};

export function EmpenhoCNPJ({ open, onClose }: EmpenhoCNPJProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);
  const [filters, setFilters] = useState<any>(defaultFilters);

  const { control, handleSubmit, reset, watch } = useForm<any>({
      defaultValues: defaultFilters,
    });

  async function handleGetData(page: number) {
    setLoadingData(true);

    try {
      /*const response = await EmpenhosHistoricoService.list();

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
      setLoadingData(false);*/
    } catch (e) {
      console.log("erro handleGetData", e);
    }
  }

  function handleClose() {
    onClose?.();
  }

  function getTableColumns() {
    const columns: AgColDef<any>[] = [
      {
        field: "MUDAR",
        headerName: "Contrato/Licitação",
        cellRenderer: ({ data: row }) =>
          dayjs(row.empenhoDoctoDataInclusao).format("DD/MM/YYYY"),
      },
      {
        field: "MUDAR",
        headerName: "CNPJ",
      },
      {
        field: "MUDAR",
        headerName: "Razão Social",
      },
      {
        field: "MUDAR",
        headerName: "Status",
      },
      {
        field: "MUDAR",
        headerName: "CD",
      },
      {
        field: "MUDAR",
        headerName: "",
        maxWidth: 80
      },
    ];

    return columns;
  }

  function handleSearch(data) {
    setFilters(data);
  }

  function handleClear() {
    reset({ ...defaultFilters });
    setFilters(defaultFilters);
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
            label="Contrato/Licitação:"
            name="MUDAR"
            disabled={true}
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
            label="CNPJ:"
            name="MUDAR"
            disabled={true}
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
            label="Razão Social:"
            name="MUDAR"
            disabled={true}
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
            label="CD"
            name="MUDAR"
            options={[
              { value: '', label: 'Selecione...' },
              { value: 'ADM', label: 'Administrador' },
              { value: 'ATD', label: 'Atendente' },
              { value: 'GER', label: 'Gerente' },
              { value: 'REP', label: 'Representante' },
              { value: 'SUP', label: 'Supervisor' },
            ]}
          />
        </Grid>
      </Grid>
    );
  }

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Empenho X Contrato/Cliente"
      open={open}
      onClose={handleClose}
    >
      <Stack flexGrow={1} gap={2}>
        <CardFilter
            title="Filtros"
            onClear={handleClear}
            onSearch={handleSubmit(handleSearch)}
            singleFilter={renderSingleFilter()}
          />
        <AutoSizer>
          {({ width, height }) => (
            <AgTable<any>
              columnDefs={getTableColumns()}
              rowData={data ?? []}
              totalCount={count}
              paginationType="infinite"
              onGetData={handleGetData}
              pageSize={pageSize}
              page={currentPage}
              autoFireFirstTime={true}
              height={height}
              minHeight={height}
              width={width}
              loading={loadingData}
            />
          )}
        </AutoSizer>
      </Stack>
    </Modal>
  );
}
