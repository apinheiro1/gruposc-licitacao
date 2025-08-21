import {
  AgColDef,
  AgTable,
  CardFilter,
  DialogConfirm,
  InputControl,
  Modal,
  SelectAllHeader,
  SelectCheckboxRenderer,
  SelectControl,
} from "gruposc-ui";
import { useEffect, useMemo, useState } from "react";
import { IconButton, Stack, Tooltip } from "@mui/material";
import AutoSizer from "react-virtualized-auto-sizer";
import { useForm } from "react-hook-form";
import { Grid } from "@mui/system";
import { RiAddFill } from "react-icons/ri";
import AprovadoresContratoService from "../../../aprovadores/services/AprovadoresContratoService";
import { toast } from "react-toastify";

const defaultFilters = {
  usuarioId: "",
  usuarioNome: "",
  usuarioTipoId: "",
};

export function ListaNaoSelecionados({
  tipoUsuario,
  refreshKey,
  onRefresh,
}: {
  tipoUsuario: { label: string; value: string }[];
  refreshKey: number;
  onRefresh: () => void;
}) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [selecteds, setSelecteds] = useState<(string | number)[]>([]);
  const [filters, setFilters] = useState(defaultFilters);

  const [openDialogConfirm, setOpenDialogConfirm] = useState(false);
  const [openDialogConfirmRemove, setOpenDialogConfirmRemove] = useState(false);

  const [loadingAprovadores, setLoadingAprovadores] = useState(false);
  useEffect(() => {
    handleGetData(1);
    setCount(0);
  }, [filters, refreshKey]);

  const { control, handleSubmit, reset } = useForm<any>({
    defaultValues: defaultFilters,
  });

  async function handleGetData(page: number) {
    setLoadingData(true);

    await AprovadoresContratoService.listarAprovadores({
      ...filters,
      situacao: 0,
      pageNumber: page,
      pageSize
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

  function handleAddAprovadores() {
    if (selecteds.length) {
      setLoadingAprovadores(true);
      console.log(selecteds);

      const aprovadoresPromises = selecteds.map((item) => {
        return AprovadoresContratoService.adicionarAprovadores({
          usuarioId: item.toString(),
        });
      });

      Promise.all(aprovadoresPromises)
        .then((res) => {
          toast.success("Aprovadores adicionados com sucesso");
          console.log(res);
          setOpenDialogConfirm(false);
          setSelecteds([]);
          setSelectAll(false);
          if (onRefresh) onRefresh();
          return res;
        })
        .catch((err) => {
          toast.error("Erro ao adicionar aprovadores");
          console.log(err);
          return err;
        })
        .finally(() => {
          setLoadingAprovadores(false);
        });
    }
  }

  function handleRemoveAprovadores() {
    if (selecteds.length) {
      setLoadingAprovadores(true);
      console.log(selecteds);

      const aprovadoresPromises = selecteds.map((item) => {
        return AprovadoresContratoService.removerAprovadores({
          usuarioId: item.toString(),
        });
      });

      Promise.all(aprovadoresPromises)
        .then((res) => {
          toast.success("Aprovadores removidos com sucesso");
          console.log(res);
          setOpenDialogConfirm(false);
          setSelecteds([]);
          setSelectAll(false);
          if (onRefresh) onRefresh();
          return res;
        })
        .catch((err) => {
          toast.error("Erro ao remover aprovadores");
          console.log(err);
          return err;
        })
        .finally(() => {
          setLoadingAprovadores(false);
        });
    }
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
            label="Tipo de usuário"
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
        <Tooltip
          title={
            selecteds.length
              ? `Adicionar aprovadores`
              : "Selecione ao menos um aprovador"
          }
        >
          <IconButton
            color="primary"
            sx={{
              bgcolor: "primary.main",
              "&:hover": {
                bgcolor: "primary.dark",
              },
            }}
            onClick={() =>
              selecteds.length ? setOpenDialogConfirm(true) : null
            }
          >
            <RiAddFill color="white" />
          </IconButton>
        </Tooltip>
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

  function renderModalConfirm() {
    return (
      <DialogConfirm
        open={openDialogConfirm}
        title="Confirmar adição de aprovadores"
        description="Deseja adicionar os aprovadores selecionados?"
        buttonCancelText="Cancelar"
        buttonConfirmText="Confirmar"
        onCancel={() => setOpenDialogConfirm(false)}
        onConfirm={() => {
          handleAddAprovadores();
        }}
        isLoading={loadingAprovadores}
      />
    );
  }

  function renderModalConfirmRemove() {
    return (
      <DialogConfirm
        open={openDialogConfirmRemove}
        title="Confirmar remoção de aprovadores"
        description="Deseja remover os aprovadores selecionados?"
        buttonCancelText="Cancelar"
        buttonConfirmText="Confirmar"
        onCancel={() => setOpenDialogConfirm(false)}
        onConfirm={() => {
          handleRemoveAprovadores();
        }}
        isLoading={loadingAprovadores}
      />
    );
  }


  return (
    <Stack gap={"14px"} flex={1} minWidth={0}>
      <CardFilter
        title="Aprovadores de contrato Não Selecionados"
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
              height={height}
              minHeight={height}
              width={width}
              loading={loadingData}
              selectedAll={selectAll}
              selectedItems={selecteds}
              getRowId={getRowId}
              onSelectedItemsChange={handleSelectionChange}
              onSelectAllChanged={handleSelectAllChange}
            />
          )}
        </AutoSizer>
      </Stack>

      {openDialogConfirm && renderModalConfirm()}
      {openDialogConfirmRemove && renderModalConfirmRemove()}
    </Stack>
  );
}
