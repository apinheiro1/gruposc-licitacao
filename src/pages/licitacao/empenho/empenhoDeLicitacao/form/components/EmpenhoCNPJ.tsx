import { cleanFiltersObjectKeys } from '@/utils/cleanFiltersObjectKeys';
import { IconButton, Stack } from '@mui/material';
import { Grid } from '@mui/system';
import {
  AgColDef,
  AgTable,
  CardFilter,
  InputControl,
  Modal,
  SelectControl,
} from 'gruposc-ui';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { FcCheckmark } from 'react-icons/fc';
import AutoSizer from 'react-virtualized-auto-sizer';
import ClientesEmpenhoService from '../../../services/ClientesEmpenhoService';
import { ClientesEmpenhoApiList } from '../../../types/ClientesEmpenhoTypes';
import { EmpenhoCNPJItem } from '../../../types/EmpenhoCNPJ';
import FilialService from '../../../services/FilialService';
import { FiliasApiList } from '../../../types/FiliasTypes';

interface EmpenhoCNPJProps {
  open: boolean;
  onClose: () => void;
  onSelect?: (item: any) => void;
}

const defaultFilters: any = {
  contratoLicitacaoId: '',
  clienteCNPJ: '',
  clienteRazaoSocial: '',
  estabelecimentoId: '',
};

export function EmpenhoCNPJ({ open, onClose, onSelect }: EmpenhoCNPJProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState<ClientesEmpenhoApiList[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);
  const [filters, setFilters] = useState<any>(defaultFilters);
  const [filiaisOptions, setFiliaisOptions] = useState<{ value: string; label: string }[]>([]);

  const { control, handleSubmit, reset } = useForm<any>({
    defaultValues: defaultFilters,
  });

  useEffect(() => {
    const loadFiliais = async () => {
      try {
        const response = await FilialService.list();
        const options = response.map((filial: FiliasApiList) => ({
          value: filial.estabelecimentoId,
          label: `${filial.estabelecimentoId} - ${filial.estabelecimentoRazaoSocial}`,
        }));
        setFiliaisOptions(options);
      } catch (error) {
        console.error('Erro ao carregar filiais:', error);
      }
    };

    if (open) loadFiliais();
  }, [open]);

  function handleClose() {
    onClose?.();
  }

  function handleSelecionarItem(item) {
    onSelect?.(item);
    handleClose();
  }

  function getTableColumns(): AgColDef<EmpenhoCNPJItem>[] {
    const columns: AgColDef<EmpenhoCNPJItem>[] = [
      {
        field: 'contratoLicitacaoId',
        headerName: 'Contrato/Licitação',
      },
      {
        field: 'clienteCNPJ',
        headerName: 'CNPJ',
      },
      {
        field: 'clienteRazaoSocial',
        headerName: 'Razão Social',
      },
      {
        field: 'contratoStatusId',
        headerName: 'Status',
      },
      {
        field: 'lojaFormatada',
        headerName: 'CD',
      },
      {
        field: 'acoes',
        headerName: '',
        maxWidth: 80,
        cellRenderer: ({ data: row }) => (
          <IconButton>
            <FcCheckmark onClick={() => handleSelecionarItem(row)} />
          </IconButton>
        ),
      },
    ];

    return columns;
  }

  function handleSearch(values) {
    handleGetData(1, values);
    setCount(0);
    setFilters(values);
  }

  async function handleGetData(page: number, filtersToUse?: any) {
    setLoadingData(true);

    try {
      const _filters = cleanFiltersObjectKeys(filtersToUse ?? filters);
      const response = await ClientesEmpenhoService.contratoCliente({
        ..._filters,
        page,
        pageSize,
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
      console.log('erro handleGetData', e);
    }
  }

  function handleClear() {
    reset({ ...defaultFilters });
    setFilters(defaultFilters);
    handleGetData(1, defaultFilters)
  }

  function renderSingleFilter() {
    return (
      <Grid container columnSpacing={1} flexGrow={1} wrap='wrap'>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label='Contrato/Licitação:'
            name='contratoLicitacaoId'
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl control={control} label='CNPJ:' name='clienteCNPJ' />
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
            label='Razão Social:'
            name='clienteRazaoSocial'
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
            label='CD'
            name='estabelecimentoId'
            options={[
              { value: '', label: 'Selecione...' },
              ...filiaisOptions,
            ]}
          />
        </Grid>
      </Grid>
    );
  }

  return (
    <Modal
      maxWidth='xl'
      fullWidth
      fullHeight
      title='Empenho X Contrato/Cliente'
      open={open}
      onClose={handleClose}
    >
      <Stack flexGrow={1} gap={2}>
        <CardFilter
          title='Filtros'
          onClear={handleClear}
          onSearch={handleSubmit(handleSearch)}
          singleFilter={renderSingleFilter()}
        />
        <AutoSizer>
          {({ width, height }) => (
            <AgTable<EmpenhoCNPJItem>
              columnDefs={getTableColumns()}
              rowData={data ?? []}
              totalCount={count}
              paginationType='infinite'
              onGetData={handleGetData}
              pageSize={pageSize}
              page={currentPage}
              autoFireFirstTime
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
