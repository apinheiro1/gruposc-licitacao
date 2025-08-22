import { Stack } from '@mui/material';
import dayjs from 'dayjs';
import { AgColDef, AgTable, Modal } from 'gruposc-ui';
import { useState } from 'react';
import AutoSizer from 'react-virtualized-auto-sizer';
import EmpenhosService from '../../services/EmpenhosService';

interface OcEmpenhoProps {
  item: any;
  onClose: () => void;
}

export function OcEmpenho({ item, onClose }: OcEmpenhoProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);
  const [data, setData] = useState([]);

  function handleClose() {
    onClose?.();
  }

  async function handleGetData(page: number) {
    setLoadingData(true);

    try {
      const response = await EmpenhosService.pesquisaEmpenhoGrade({
        empenhoCodigoId: item.empenhoCodigoId,
        contratoLicitacaoId: item.contratoLicitacaoId,
        contratoLicitacaoSeq: item.contratoLicitacaoSeq,
        estabelecimentoId: item.estabelecimentoId,
        clienteId: item.clienteId,
        clienteIdFaturamento: item.clienteIdFaturamento,
        tipoPedidoId: item.tipoPedidoId,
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

  function getTableColumns() {
    const columns: AgColDef<any>[] = [
      { field: 'empenhoGradeSeq', headerName: 'Empenho Grade Seq' },
      {
        field: 'ordemCompraNumero',
        headerName: 'OC',
        cellRenderer: ({ data: row }) => row.ocEmpenhoSeq || 'S/Nº',
      },
      { field: 'contratoLicitacaoSeq', headerName: 'Contrato Licitação' },
      { field: 'ordemCompraUsuarioId', headerName: 'Emissor' },
      {
        field: 'ordemCompraData',
        headerName: 'Data',
        cellRenderer: () => dayjs().format('DD/MM/YYYY'),
      },
    ];

    return columns;
  }

  return (
    <Modal
      maxWidth='xl'
      fullWidth
      title='Oedem de Compra'
      open={item != null}
      onClose={handleClose}
    >
      <Stack sx={{ height: '80vh' }}>
        <Stack flex={1}>
          <AutoSizer>
            {({ width }) => (
              <AgTable
                columnDefs={getTableColumns()}
                rowData={data}
                totalCount={1}
                paginationType='infinite'
                onGetData={handleGetData}
                pageSize={pageSize}
                page={currentPage}
                autoFireFirstTime={false}
                height={150}
                width={width}
              />
            )}
          </AutoSizer>
        </Stack>
      </Stack>
    </Modal>
  );
}
