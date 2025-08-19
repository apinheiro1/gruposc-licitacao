import { Stack } from '@mui/material';
import dayjs from 'dayjs';
import { AgColDef, AgTable, Modal } from 'gruposc-ui';
import { useEffect, useState } from 'react';
import AutoSizer from 'react-virtualized-auto-sizer';
import EmpenhosHistoricoService from '../../../services/EmpenhosHistoricoService';
import { EmpenhosHistoricoApiList } from '../../../types/EmpenhosHistoricoTypes';
import { EmpenhoQuery } from '../../../types/EmpenhoTypes';

interface EmpenhoHistoricoProps {
  open: boolean;
  onClose: () => void;
  item?: EmpenhoQuery | null;
}

export function EmpenhoHistorico({
  open,
  onClose,
  item,
}: EmpenhoHistoricoProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (open) {
      handleGetData(1);
    }
  }, [open]);

  async function handleGetData(page: number) {
    setLoadingData(true);

    try {
      const response = await EmpenhosHistoricoService.list({
        contratoLicitacaoId: item.contratoLicitacaoId,
        clienteId: item.clienteId,
        estabelecimentoId: item.estabelecimentoId,
        contratoLicitacaoSeq: item.contratoLicitacaoSeq,
        tipoPedidoId: item.tipoPedidoId,
        empenhoCodigoId: item.empenhoCodigoId,
        clienteIdFaturamento: item.clienteIdFaturamento,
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

  function handleClose() {
    onClose?.();
  }

  function getTableColumns() {
    const columns: AgColDef<EmpenhosHistoricoApiList>[] = [
      {
        field: 'dataHora',
        headerName: 'Data/Hora',
        cellRenderer: ({ data: row }) =>
          dayjs(row.empenhoDoctoDataInclusao).format('DD/MM/YYYY'),
      },
      {
        field: 'usuario',
        headerName: 'Usuario',
      },
      {
        field: 'empenhoStatusId',
        headerName: 'Status',
      },
      {
        field: 'registros',
        headerName: 'Registros',
        minWidth: 800,
      },
    ];

    return columns;
  }

  return (
    <Modal
      maxWidth='xl'
      fullWidth
      fullHeight
      title='Historico'
      open={open}
      onClose={handleClose}
    >
      <Stack style={{ flexGrow: 1, height: '100%' }}>
        <AutoSizer>
          {({ width, height }) => (
            <AgTable<EmpenhosHistoricoApiList>
              columnDefs={getTableColumns()}
              rowData={data ?? []}
              totalCount={count}
              paginationType='infinite'
              onGetData={handleGetData}
              pageSize={pageSize}
              page={currentPage}
              autoFireFirstTime
              height={height}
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
