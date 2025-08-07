import {
  AgColDef,
  AgTable,
  Button,
  CardFilter,
  InputControl,
  InputNumberControl,
  Modal,
  SelectControl,
} from "gruposc-ui";
import { useEffect, useState } from "react";
import AutoSizer from "react-virtualized-auto-sizer";
import { FcCheckmark } from "react-icons/fc";
import EmpenhosContratoItemService from "../../../services/EmpenhosContratoItemService";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Grid2 as Grid, IconButton, Stack } from "@mui/material";

interface EmpenhoContratoItemProps {
  item: any;
  onClose: () => void;
}

const defaultFilters: any = {};

export function EmpenhoContratoItem({
  item,
  onClose,
}: EmpenhoContratoItemProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);

  const [filters, setFilters] = useState<any>(defaultFilters);

  const { control, handleSubmit, reset, watch } = useForm<any>({
    defaultValues: defaultFilters,
  });

  useEffect(() => {
    if (item) {
      handleGetData(1);
    }
  }, [item]);

  async function handleGetData(page: number) {
    setLoadingData(true);

    try {
      const response = await EmpenhosContratoItemService.list(filters);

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
      setLoadingData(false);
    } catch (e) {
      console.log("erro handleGetData", e);
    }
  }

  function handleClose() {
    onClose?.();
  }

  function handleSelecionarItem() {
    const validations = [
      {
        field: watch("quantidadeInp"),
        message: "A quantidade do item não foi informada!",
      },
      {
        field: watch("valorUnitario"),
        message: "O valor do item não foi informado!",
      },
      {
        field: watch("previsaoEntrega"),
        message: "Informe o endereço de entrega do item !",
      },
    ];

    const invalid = validations.find(
      ({ field }) => field === undefined || field === null
    );

    if (invalid) {
      toast.error(invalid.message);
      return;
    }

    handleClose();
  }

  function getTableColumns() {
    const columns: AgColDef<any>[] = [
      {
        checkboxSelection: true,
        headerCheckboxSelection: true,
        field: "id",
        headerName: "",
        maxWidth: 50,
        minWidth: 50,
      },
      { field: "itemCodigo", headerName: "Código" },
      { field: "itemDescricao", headerName: "Descrição", minWidth: 200 },
      { field: "fabricanteNome", headerName: "Fabricante", minWidth: 150 },
      {
        field: "quantidadeInp",
        headerName: "Qtd",
        minWidth: 150,
        cellRenderer: () => (
          <InputControl control={control} name="quantidadeInp" />
        ),
      },
      { field: "quantidade", headerName: "Qtd" },
      { field: "saldo", headerName: "Saldo" },
      {
        field: "valorUnitario",
        headerName: "Valor",
        minWidth: 150,
        cellRenderer: () => (
          <InputNumberControl control={control} name="valorUnitario" />
        ),
      },
      {
        field: "valorUnitarioComDesconto",
        headerName: "Valor",
        cellRenderer: ({ value }) =>
          new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(value ?? 0),
      },
      {
        field: "valorTotal",
        headerName: "Total",
        cellRenderer: ({ value }) =>
          new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(value ?? 0),
      },
      {
        field: "notaFiscalDevolucao",
        headerName: "NF Devolução",
        minWidth: 150,
        cellRenderer: () => <InputControl control={control} name="MUDAR" />,
      },
      {
        field: "previsaoEntrega",
        headerName: "Entrega",
        minWidth: 150,
        cellRenderer: ({ value, rowIndex }) => (
          <SelectControl
            control={control}
            name="previsaoEntrega"
            options={[
              {
                label: "Entrega",
                value: "Entrega",
              },
            ]}
          />
        ),
      },
      {
        field: "",
        headerName: "",
        cellRenderer: ({ rowIndex }) => (
          <IconButton
            sx={{
              transition: "transform 0.2s ease-in-out",
              "&:hover": {
                transform: "scale(1.2)",
              },
            }}
          >
            <FcCheckmark onClick={handleSelecionarItem} />
          </IconButton>
        ),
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
    setData([]);
    setCount(0);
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
            name="itemCodigo"
            label="Código"
            size="small"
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
            name="itemDescricao"
            label="Descrição"
            size="small"
          />
        </Grid>
      </Grid>
    );
  }

  function renderAdditionalButtonsRigth() {
    return [
      <Button
        variant="outlined"
        color="primary"
        onClick={handleSubmit(handleSearch)}
        startIcon={<FcCheckmark />}
      >
        Adicionar
      </Button>,
    ];
  }

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Historico"
      open={item !== null}
      onClose={handleClose}
      actions={renderAdditionalButtonsRigth()}
    >
      <Stack style={{ flexGrow: 1, height: "100%" }} gap="16px">
        <CardFilter
          title=""
          onClear={handleClear}
          onSearch={handleSubmit(handleSearch)}
          singleFilter={renderSingleFilter()}
        />
        <Stack style={{ flexGrow: 1 }}>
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
      </Stack>
    </Modal>
  );
}
