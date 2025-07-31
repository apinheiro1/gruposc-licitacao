import { Stack } from "@mui/system";
import {
  useDialogConfirm,
  Button,
  Card,
  CardFilter,
  InputControl,
  AgTable,
  AgColDef,
  DialogConfirm,
} from "gruposc-ui";
import {
  ProdutoConcorrenteApiList,
  ProdutoConcorrenteDefaultFilters,
  ProdutoConcorrenteFilterForm,
} from "../../types/ProdutosConcorrenteTypes";
import { Grid2 as Grid, IconButton } from "@mui/material";
import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import importacaoService from "../../services/ImportacaoService";
import { UploadArquivoItens } from "../../componente/UploadArquivoItens";
import { useForm } from "react-hook-form";
import { useEffect, useState, useMemo } from "react";
import AutoSizer from "react-virtualized-auto-sizer";
import { Link, useNavigate } from "react-router";
import { PiPencilSimple } from "react-icons/pi";
import { RiAddFill } from "react-icons/ri";
import { MdDelete } from "react-icons/md";
import { toast } from "react-toastify";
import { LuFileUp } from "react-icons/lu";

function getApiFilters(filters: ProdutoConcorrenteFilterForm) {
  const { ...apiFilters } = filters;
  return apiFilters;
}

export function ProdutosConcorrenteList() {
  const navigate = useNavigate();
  useDispatchRouteChangeEvent({
    data: { title: "Importação - Produtos Concorrentes" },
  });
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [count, setCount] = useState(0);
  const pageSize = 50;

  const { control, handleSubmit, reset } =
    useForm<ProdutoConcorrenteFilterForm>({
      defaultValues: ProdutoConcorrenteDefaultFilters,
    });

  const [filters, setFilters] = useState<ProdutoConcorrenteFilterForm>(
    ProdutoConcorrenteDefaultFilters
  );
  const handleEdit = (
    produtosConcorrenteFilterForm: ProdutoConcorrenteFilterForm
  ) => {
    navigate(`/importacao-produtos-concorrentes/edit`, {
      state: { produtosConcorrenteFilterForm },
    });
  };

  useEffect(() => {
    handleGetData(1);
    setCount(0);
  }, [filters]);

  function calcularPaginacao<T>(
    rows: T[],
    hasNextPage: boolean,
    page: number,
    currentPage: number,
    pageSize: number,
    previousData: T[]
  ) {
    let newData = [...rows];

    if (page > currentPage) {
      newData = [...previousData, ...newData];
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

    return { newData, newCount };
  }

  async function handleGetData(page: number) {
    const apiFilters = getApiFilters(filters);
    setLoadingData(true);
    apiFilters.pageNumber = page;
    apiFilters.pageSize = pageSize;

    await importacaoService
      .listConcorrentesProdutos({
        ...apiFilters,
      })
      .then((response) => {
        const { data: rows, hasNextPage } = response;

        const { newData, newCount } = calcularPaginacao(
          rows,
          hasNextPage,
          page,
          currentPage,
          pageSize,
          data
        );

        setCurrentPage(page);
        setData(newData);
        setCount(newCount);
      })
      .catch((e) => {
        toast.error("Ocorreu um erro na busca");
      })
      .finally(() => {
        setLoadingData(false);
      });
  }

  function handleClear() {
    reset({ ...ProdutoConcorrenteDefaultFilters });
    setFilters(ProdutoConcorrenteDefaultFilters);
    setData([]);
    setCount(0);
    setCurrentPage(1);
  }

  function handleSearch(data: ProdutoConcorrenteFilterForm) {
    setFilters(data);
  }

  const dialog = useDialogConfirm<{ index: number }>();

  async function handleOnConfirmDelete(id) {
    await importacaoService
      .deleteConcorrentesProdutos(id)
      .then((res) => {
        toast.success("Produto concorrente excluído com sucesso");
        const apiFilters = getApiFilters(filters);
        handleSearch(apiFilters);

        return res;
      })
      .catch((e) => {
        toast.error("Ocorreu um erro ao excluir o produto concorrente");

        return e;
      })
      .finally(() => {
        dialog.handleClose();
      });
  }

  const renderedDialogConfirmDelete = useMemo(() => {
    const description = "Você tem certeza de que deseja excluir o item?";
    return (
      <DialogConfirm
        open={dialog.open}
        title="Excluir"
        description={description}
        buttonCancelText="Não"
        buttonConfirmText="Sim"
        buttonConfirmVariant="contained"
        onCancel={dialog.handleClose}
        onConfirm={() => handleOnConfirmDelete(dialog.data?.index)}
        maxWidth="xs"
      />
    );
  }, [dialog.open, handleOnConfirmDelete]);

  function handleRemoveItem(index: number) {
    dialog.handleOpen({
      index,
    });
  }

  function getTableColumns() {
    const columns: AgColDef<ProdutoConcorrenteApiList>[] = [
      { field: "id", headerName: "Código", minWidth: 120, maxWidth: 120 },
      { field: "descricao", headerName: "Descrição" },
      {
        field: "id",
        headerName: "Actions",
        minWidth: 140,
        maxWidth: 140,
        cellRenderer: ({ data: row }): React.JSX.Element => (
          <Stack direction="row" gap="4px">
            <IconButton onClick={() => handleEdit(row)}>
              <PiPencilSimple />
            </IconButton>
            <IconButton onClick={() => handleRemoveItem(row.id)}>
              <MdDelete />
            </IconButton>
          </Stack>
        ),
      },
    ];

    return columns;
  }

  function renderHeaderButtons() {
    return (
      <>
        <Link to="/importacao-produtos-concorrentes/import">
          <Button variant="contained" color="primary" startIcon={<LuFileUp />}>
            Importar
          </Button>
        </Link>
        <Link to="/importacao-produtos-concorrentes/novo">
          <Button variant="contained" color="primary" startIcon={<RiAddFill />}>
            Novo
          </Button>
        </Link>
      </>
    );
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
            label="Produto Concorrente"
            name="descricao"
          />
        </Grid>
      </Grid>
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
      <Stack direction="column" flexGrow={1} minHeight={0} gap={"14px"}>
        <CardFilter
          title="Filtros"
          onClear={handleClear}
          onSearch={handleSubmit(handleSearch)}
          singleFilter={renderAllFilters()}
          headerButtons={renderHeaderButtons()}
        />

        <Stack flexGrow={1}>
          <AutoSizer>
            {({ height, width }) => (
              <AgTable<ProdutoConcorrenteApiList>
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
          {renderedDialogConfirmDelete}
        </Stack>
      </Stack>
    </Stack>
  );
}
