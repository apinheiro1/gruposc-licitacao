
import { AgColDef, AgTable, Button, CardFilter, InputControl, Modal, SelectAllHeader, SelectCheckboxRenderer, SelectControl } from "gruposc-ui";
import { useEffect, useState } from "react";
import { IconButton, Stack } from "@mui/material";
import AutoSizer from 'react-virtualized-auto-sizer'
import dayjs from 'dayjs'
import { useForm } from 'react-hook-form'
import { Grid } from '@mui/system'
import { RiAddFill } from 'react-icons/ri'
import AprovadoresContratoService from '../../../aprovadores/services/AprovadoresContratoService'

const defaultFilters = {}

export function ListaNaoSelecionados() {

  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [selecteds, setSelecteds] = useState<(string | number)[]>([]);

  const [filters, setFilters] = useState(
      defaultFilters
    );

  useEffect(() => {
      handleGetData(1);
      setCount(0);
  }, [filters]);

  const { control, handleSubmit, reset, watch } =
      useForm<any>({
        defaultValues: defaultFilters,
      });

  async function handleGetData(page: number) {
      setLoadingData(true);

      try {
        const response = await AprovadoresContratoService.listNaoSelecionados();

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

  function getTableColumns() {
    const columns: AgColDef<any>[] = [
        {
          width: 60,
          maxWidth: 60,
          cellRenderer: SelectCheckboxRenderer,
          headerComponent: SelectAllHeader,
        },
        {
            field: "codigo",
            headerName: "Código",
        },
        {
            field: "nome",
            headerName: "Nome",
        },
        {
            field: "tipoUsuario",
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
    return item?.codigo;
  }

  function renderSingleFilter() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap='wrap'>
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Código:'
            name='MUDAR'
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
            label='Nome:'
            name='MUDAR'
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

  function renderHeaderButtons() {
      return (
        <>
          <IconButton
              color="primary"
              sx={{
                bgcolor: 'primary.main',
                '&:hover': {
                  bgcolor: 'primary.dark',
                },
              }}
            >
              <RiAddFill color="white" />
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
      <Stack gap={'14px'} flex={1} minWidth={0}>
        <CardFilter
            title='Aprovadores de contrato Não Selecionados'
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
