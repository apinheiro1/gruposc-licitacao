import { cleanFiltersObjectKeys } from '@/utils/cleanFiltersObjectKeys'
import {
    AgColDef,
    AgTable,
    Modal
} from 'gruposc-ui'
import { useState } from 'react'
import AutoSizer from 'react-virtualized-auto-sizer'
import ClientesEmpenhoService from '../../../services/ClientesEmpenhoService'
import { ClientesEmpenhoApiList } from '../../../types/ClientesEmpenhoTypes'
import { EmpenhoQuery } from '../../../types/EmpenhoTypes'

interface EmpenhoHistoricoProps {
  open: boolean;
  onClose: () => void;
  item?: EmpenhoQuery | null;
}

const defaultFilters: any = {
};

export function VisualizarPedidos({ open, onClose, item }) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState<ClientesEmpenhoApiList[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);
  const [filters, setFilters] = useState<any>(defaultFilters);

  function handleClose() {
    onClose?.();
  }

  function getTableColumns() {
    const columns: AgColDef<any>[] = [
      {
        field: 'MUDAR',
        headerName: 'Código',
      },
      {
        field: 'MUDAR',
        headerName: 'CD',
      },
      {
        field: 'MUDAR',
        headerName: 'Cliente',
      },
      {
        field: 'MUDAR',
        headerName: 'Qtd',
      },
      {
        field: 'MUDAR',
        headerName: 'Usuário',
      },
      {
        field: 'MUDAR',
        headerName: 'Data do Pedido',
      },
      {
        field: 'MUDAR',
        headerName: 'Transportadora',
      },
      {
        field: 'MUDAR',
        headerName: 'Data Previsão',
      },
      {
        field: 'MUDAR',
        headerName: 'Status',
      },
      {
        field: 'MUDAR',
        headerName: 'Tipo de endereço / Endereço',
      },

    ];

    return columns;
  }

  function handleSearch(values) {
    handleGetData(1);
    setCount(0);
    setFilters(values);
  }

  async function handleGetData(page: number) {
    setLoadingData(true);

    try {
      const _filters = cleanFiltersObjectKeys(filters);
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

  return (
    <Modal
      maxWidth='xl'
      fullWidth
      fullHeight
      title='Empenho X Pedidos | Item: []'
      open={open}
      onClose={handleClose}
    >
        <AutoSizer>
          {({ width, height }) => (
            <AgTable<any>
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
    </Modal>
  );
}
