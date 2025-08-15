import { cleanFiltersObjectKeys } from '@/utils/cleanFiltersObjectKeys'
import { IconButton, Stack } from "@mui/material"
import { Grid } from '@mui/system'
import { AgColDef, AgTable, CardFilter, InputControl, Modal, SelectControl } from "gruposc-ui"
import { useState } from "react"
import { useForm } from 'react-hook-form'
import { FcCheckmark } from 'react-icons/fc'
import AutoSizer from "react-virtualized-auto-sizer"
import ClientesEmpenhoService from '../../../services/ClientesEmpenhoService'

interface EmpenhoCNPJProps {
  open: boolean;
  onClose: () => void;
  onSelect?: (item: any) => void;
}

const defaultFilters: any = {
  contratoLicitacaoProcesso: '',
  clienteCNPJ: '',
  clienteRazaoSocial: '',
  contratoStatusId: ''
}

export function EmpenhoCNPJ({ open, onClose, onSelect  }: EmpenhoCNPJProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);
  const [filters, setFilters] = useState<any>(defaultFilters);

  const { control, handleSubmit, reset } = useForm<any>({
    defaultValues: defaultFilters
  });

    function handleClose() {
      onClose?.();
    }

    function handleSelecionarItem(item) {
      onSelect?.(item);
      handleClose();
    }

  function getTableColumns() {
    const columns: AgColDef<any>[] = [
      {
        field: "contratoLicitacaoProcesso",
        headerName: "Contrato/Licitação",
      },
      {
        field: "clienteCNPJ",
        headerName: "CNPJ",
      },
      {
        field: "clienteRazaoSocial",
        headerName: "Razão Social",
      },
      {
        field: "contratoStatusDescricao",
        headerName: "Status",
      },
      {
        field: "contratoStatusId",
        headerName: "CD",
      },
      {
        field: "acoes",
        headerName: "",
        maxWidth: 80,
        cellRenderer: ({ data: row, node: { rowIndex } }) => (
          <IconButton
            sx={{
              transition: "transform 0.2s ease-in-out",
              "&:hover": {
                transform: "scale(1.2)",
              },
            }}
          >
            <FcCheckmark onClick={() => handleSelecionarItem(row)} />
          </IconButton>
        ),
      },
    ];

    return columns;
  }


  function handleSearch(values: any) {
    handleGetData(1);
    setCount(0);
    setFilters(values);
  }

  async function handleGetData(page: number) {
      setLoadingData(true);

      try {

        const _filters = cleanFiltersObjectKeys(filters)
        console.log('filters:', _filters)
         const response = await ClientesEmpenhoService.contratoCliente({
          ..._filters,
          page,
          pageSize
        });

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
            name="contratoLicitacaoProcesso"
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
            name="clienteCNPJ"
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
            name="clienteRazaoSocial"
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
            name="contratoStatusId"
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
