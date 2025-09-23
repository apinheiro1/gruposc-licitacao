import useDispatchRouteChangeEvent from "@/hooks/useDispatchRouteChangeEvent";
import { Grid, Stack } from "@mui/system";
import {
  AgColDef,
  AgTable,
  Button,
  Card,
  CardFilter,
  InputControl,
} from "gruposc-ui";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { ImportacaoDadosAdicionaisItensForm } from "../form/ImportacaoDadosAdicionaisItensForm";
import AutoSizer from "react-virtualized-auto-sizer";
import dayjs from "dayjs";
import { IconButton } from "@mui/material";
import { PiPencilSimple } from "react-icons/pi";
import ImportacaoDadosAdicionaisItensService from "../services/ImportacaoDadosAdicionaisItensService";
import { ImportacaoDadosAdicionaisItensApiList } from "../types/ImportacaoDadosAdicionaisItensTypes";
import { RiAddFill } from "react-icons/ri";
import { Link } from "react-router";
import { LuFileUp } from "react-icons/lu";
import { toast } from "react-toastify";
import { UploadArquivoItensAdicionaisItens } from "../componente/UploadArquivoItensAdicionaisItens";
import { roleConstants, useRolePermissions } from "@gruposc/auth";

const defaultFilters = {
  itemId: "",
  itemDescricao: "",
};

const componentRoles = {
  visualizar:
    roleConstants.licitacao.importacao_dados
      .ocx_vendas_licitacoes_importacao_dados_visualizar,
  criar:
    roleConstants.licitacao.importacao_dados
      .ocx_vendas_licitacoes_importacao_dados_criar,
  editar:
    roleConstants.licitacao.importacao_dados
      .ocx_vendas_licitacoes_importacao_dados_editar,
  upload:
    roleConstants.licitacao.importacao_dados
      .ocx_vendas_licitacoes_importacao_dados_upload,
} as const;

export function ImportacaoDadosAdicionaisItensList() {
  const { permissions } = useRolePermissions(componentRoles);

  useDispatchRouteChangeEvent({
    data: { title: "Importação - Dados Adicionais Itens (Propostas)" },
  });
  const pageSize = 50;
  const [count, setCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState(defaultFilters);
  const [loadingData, setLoadingData] = useState(true);
  const [data, setData] = useState(null);
  const [showModalNovoItem, setShowModalNovoItem] = useState(false);
  const [itemIndex, setItemIndex] = useState(-1);
  const [view, setView] = useState<"list" | "upload">("list");

  const { control, handleSubmit, reset } =
    useForm<ImportacaoDadosAdicionaisItensApiList>({
      defaultValues: defaultFilters,
    });

  useEffect(() => {
    handleGetData(1);
    setCount(0);
  }, [filters]);

  async function handleGetData(page: number) {
    setLoadingData(true);

    await ImportacaoDadosAdicionaisItensService.list({
      ...filters,
      pageNumber: page,
      pageSize: pageSize,
    })
      .then((response) => {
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

        return response;
      })
      .catch((e) => {
        console.log("Nenhum dado encontrado");
        setData([]);
      })
      .finally(() => {
        setLoadingData(false);
      });
  }

  function handleSearch(data) {
    setFilters(data);
  }

  function handleClear() {
    reset({ ...defaultFilters });
    setFilters(defaultFilters);
  }

  function renderHeaderButtons() {
    return (
      <Stack direction="row" gap={1}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<RiAddFill />}
          onClick={() => {
            setItemIndex(-1);
            setShowModalNovoItem(true);
          }}
        >
          Novo Item
        </Button>
      </Stack>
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
          <InputControl control={control} label="Item ID:" name="itemId" />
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
            label="Nome Produto:"
            name="itemDescricao"
          />
        </Grid>
      </Grid>
    );
  }

  function getTableColumns() {
    const columns: AgColDef<ImportacaoDadosAdicionaisItensApiList>[] = [
      { field: "itemId", headerName: "Item ID" },
      { field: "itemDescricao", headerName: "Nome Produto", minWidth: 250 },
      { field: "rms", headerName: "RMS" },
      { field: "codGGREM", headerName: "Cod. GGREM" },
      { field: "validade", headerName: "Validade" },
      { field: "procedencia", headerName: "Procedência" },
      { field: "fabricante", headerName: "Fabricante", minWidth: 250 },
      { field: "usuario", headerName: "Usuário" },
      {
        field: "dataCarga",
        headerName: "Data Carga",
        cellRenderer: ({ data: row }) =>
          dayjs(row.dataCriacao).format("DD/MM/YYYY"),
      },
      {
        field: "itemId",
        headerName: "Editar",
        maxWidth: 120,
        minWidth: 120,
        width: 120,
        cellRenderer: ({ data: row, node: { rowIndex } }): React.JSX.Element | null => {
          if (
            permissions.editar
          ) {
            return (
              <Stack direction="row" gap="4px">
                <IconButton
                  onClick={() => {
                    setItemIndex(rowIndex);
                    setShowModalNovoItem(true);
                  }}
                >
                  <PiPencilSimple />
                </IconButton>
              </Stack>
            );
          }

          return null;
        },

      },
    ];

    return columns;
  }

  function renderView() {
    if (view === "upload") {
      return <UploadArquivoItensAdicionaisItens />;
    }

    return (
      <>
        <CardFilter
          title="Selecionar Itens"
          onClear={handleClear}
          onSearch={handleSubmit(handleSearch)}
          headerButtons={renderHeaderButtons()}
          singleFilter={renderSingleFilter()}
        />

        <Stack flexGrow={1} minHeight={0}>
          <AutoSizer>
            {({ height, width }) => (
              <AgTable<ImportacaoDadosAdicionaisItensApiList>
                columnDefs={getTableColumns()}
                rowData={data ?? []}
                totalCount={count}
                onGetData={handleGetData}
                pageSize={pageSize}
                paginationType="infinite"
                loading={loadingData}
                page={currentPage}
                height={height}
                width={width}
              />
            )}
          </AutoSizer>
        </Stack>
      </>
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
        <Card>
          <Stack
            direction="row"
            justifyContent="end"
            alignItems="center"
            flexWrap="wrap"
            gap={1}
            width="100%"
          >
            <Button
              variant="outlined"
              color="primary"
              onClick={() => setView("upload")}
            >
              Envio de Arquivo
            </Button>
            <Button
              variant="outlined"
              color="primary"
              onClick={() => setView("list")}
            >
              Visualizar Dados
            </Button>
          </Stack>
        </Card>

        {renderView()}

        {showModalNovoItem && (
          <ImportacaoDadosAdicionaisItensForm
            open={showModalNovoItem}
            onClose={() => {
              setShowModalNovoItem(false);
              handleGetData(1);
            }}
            item={itemIndex >= 0 ? data[itemIndex] : null}
          />
        )}
      </Stack>
    </Stack>
  );
}
