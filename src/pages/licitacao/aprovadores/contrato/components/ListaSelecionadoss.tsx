import {
  AgColDef,
  AgTable,
  Button,
  CardFilter,
  InputControl,
  Modal,
  SelectAllHeader,
  SelectCheckboxRenderer,
  SelectControl,
} from "gruposc-ui";
import { useEffect, useState } from "react";
import { IconButton, Stack } from "@mui/material";
import AutoSizer from "react-virtualized-auto-sizer";
import dayjs from "dayjs";
import { useForm } from "react-hook-form";
import { Grid } from "@mui/system";
import { MdDelete } from "react-icons/md";
import AprovadoresContratoService from "../../services/AprovadoresContratoService";
import { toast } from "react-toastify";

const defaultFilters = {
  usuarioId: "",
  usuarioNome: "",
  usuarioTipoDescricao: "",
};

export function ListaSelecionados({ tipoUsuario }: { tipoUsuario: { label: string; value: string }[] }) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [selecteds, setSelecteds] = useState<(string | number)[]>([]);

  const [filters, setFilters] = useState(defaultFilters);

  useEffect(() => {
    handleGetData(1);
    setCount(0);
  }, [filters]);

  const { control, handleSubmit, reset } = useForm<any>({
    defaultValues: defaultFilters,
  });

  async function handleGetData(page: number) {
    setLoadingData(true);

    await AprovadoresContratoService.listarAprovadores({
      ...filters,
      situacao: 1,
    })
      .then((res) => {
        const { data: rows, hasNextPage } = res;

        let newData = [...rows];

        if (page > currentPage) {
          newData = [...data, ...newData].map((item) => ({
            ...item,
            selecionado: item.usuarioId,
          }));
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
        return res;
      })
      .catch((err) => {
        toast.error("Erro ao buscar aprovadores");
        return err;
      })
      .finally(() => {
        setLoadingData(false);
      });
  }
  function getTableColumns() {
    const columns: AgColDef<any>[] = [
      {
        width: 60,
        maxWidth: 60,
        cellRenderer: SelectCheckboxRenderer,
        headerComponent: SelectAllHeader,
      },
      {
        field: "usuarioId",
        headerName: "Código",
      },
      {
        field: "usuarioNome",
        headerName: "Nome",
      },
      {
        field: "usuarioTipoDescricao",
        headerName: "Tipo de usuário",
      },
    ];

    return columns;
  }

  function handleSelectionChange(params: any) {
    setSelecteds(params);
  }

  function handleSelectAllChange(value: boolean) {
    setSelectAll(value);
  }

  function getRowId(item) {
    return item?.usuarioId;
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
          <InputControl control={control} label="Código:" name="usuarioId" />
        </Grid>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl control={control} label="Nome:" name="usuarioNome" />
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
            name="usuarioTipoId"
            options={tipoUsuario}
          />
        </Grid>
      </Grid>
    );
  }

  function renderHeaderButtons() {
    return (
      <>
        <IconButton
          color="primary"
          sx={{
            bgcolor: "primary.main",
            "&:hover": {
              bgcolor: "primary.dark",
            },
          }}
        >
          <MdDelete color="white" />
        </IconButton>
      </>
    );
  }

  function handleClear() {
    reset({ ...defaultFilters });
    setFilters(defaultFilters);
    setCount(0);
    setCurrentPage(1);
  }

  function handleSearch(data) {
    setFilters(data);
  }

  return (
    <Stack gap={"14px"} flex={1} minWidth={0}>
      <CardFilter
        title="Aprovadores de contrato Selecionados"
        onClear={handleClear}
        onSearch={handleSubmit(handleSearch)}
        singleFilter={renderSingleFilter()}
        headerButtons={renderHeaderButtons()}
      />
      <Stack direction="column" spacing={2} height={400}>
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
              gridOptions={{
                suppressRowClickSelection: true,
              }}
              selectedAll={selectAll}
              selectedItems={selecteds}
              getRowId={getRowId}
              onSelectedItemsChange={handleSelectionChange}
              onSelectAllChanged={handleSelectAllChange}
            />
          )}
        </AutoSizer>
      </Stack>
    </Stack>
  );
}
