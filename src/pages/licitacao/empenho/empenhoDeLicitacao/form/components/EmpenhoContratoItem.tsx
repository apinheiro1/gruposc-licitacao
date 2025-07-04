
import { AgColDef, AgTable, InputControl, InputNumberControl, Modal, SelectControl } from "gruposc-ui";
import { useEffect, useState } from "react";
import { IconButton, Stack } from "@mui/material";
import AutoSizer from 'react-virtualized-auto-sizer'
import { FcCheckmark } from 'react-icons/fc'
import EmpenhosContratoItemService from '../../../services/EmpenhosContratoItemService'
import { useForm } from 'react-hook-form'

interface EmpenhoContratoItemProps {
  item: any;
  onClose: () => void;
}

const defaultFilters: any = {};

export function EmpenhoContratoItem({ item, onClose }: EmpenhoContratoItemProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);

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
        const response = await EmpenhosContratoItemService.list();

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
      { field: "quantidade", headerName: "Qtd", minWidth: 150,
        cellRenderer: () => (
          <InputControl
            control={control}
            name="MUDAR"
          />
        ),
       },
       { field: "quantidade", headerName: "Qtd"},
       { field: "saldo", headerName: "Saldo" },
       { field: "valorUnitario", headerName: "Valor", minWidth: 150,
          cellRenderer: () => (
            <InputNumberControl
              control={control}
              name="MUDAR"
            />
          ),
        },
       { field: "valorUnitarioComDesconto", headerName: "Valor",
        cellRenderer: ({ value }) =>
          new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(value ?? 0),
        },
       { field: "valorTotal", headerName: "Total",
        cellRenderer: ({ value }) =>
          new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(value ?? 0),
        },
       { field: "notaFiscalDevolucao", headerName: "NF Devolução", minWidth: 150,
          cellRenderer: () => (
            <InputControl
              control={control}
              name="MUDAR"
            />
          ),
        },
       { field: "previsaoEntrega", headerName: "Entrega", minWidth: 150,
          cellRenderer: ({ value, rowIndex }) => (
            <SelectControl
              control={control}
              name="MUDAR"
              options={[]}
            />
          ),
        },
        { field: "", headerName: "",
          cellRenderer: ({ rowIndex }) => (
            <IconButton
              sx={{
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "scale(1.2)",
                },
              }}
            >
              <FcCheckmark size={28} />
            </IconButton>
          ),
        },
    ];

    return columns;
  }

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      title="Historico"
      open={item !== null}
      onClose={handleClose}
    >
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
              width={width}
              loading={loadingData}
            />
          )}
        </AutoSizer>
      </Stack>
    </Modal>
  );
}
