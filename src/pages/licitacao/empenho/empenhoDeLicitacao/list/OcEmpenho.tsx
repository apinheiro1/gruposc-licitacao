import { Stack } from '@mui/material';
import dayjs from 'dayjs';
import { AgColDef, AgTable, Button, Modal } from 'gruposc-ui';
import { useState } from 'react';
import AutoSizer from 'react-virtualized-auto-sizer';
import EmpenhosService from '../../services/EmpenhosService';
import { EmpenhoColomnsTable } from '../../types/EmpenhoTypes';
import { DescricaoOC } from '../form/components/DescricaoOC';
import { ReenvioOrdemCompraButton } from '../form/components/reenvioOrdemCompraButton';

interface OcEmpenhoProps {
  item: any;
  onClose: () => void;
}

export function OcEmpenho({ item, onClose }: OcEmpenhoProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);
  const [openOc, setOpenOc] = useState(false);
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
    const columns: AgColDef<EmpenhoColomnsTable>[] = [
      { field: 'empenhoGradeSeq', headerName: 'Empenho Grade Seq' },
      {
        field: 'ordemCompraNumero',
        headerName: 'OC',
        cellRenderer: ({ data: row }) => (
          <Button
            variant='outlined'
            size='small'
            onClick={() => setOpenOc(true)}
          >
            {row.ocEmpenhoSeq || 'S/Nº'}
          </Button>
        ),
      },
      { field: 'contratoLicitacaoSeq', headerName: 'Contrato Licitação' },
      { field: 'ordemCompraUsuarioId', headerName: 'Emissor' },
      {
        field: 'ordemCompraData',
        headerName: 'Data',
        cellRenderer: () => dayjs().format('DD/MM/YYYY'),
      },
      {
        field: 'ordemCompraNumero', headerName: 'Reenviar', cellRenderer: ({ data: row }) => (
          <ReenvioOrdemCompraButton
            reenvioOrdemCompra={{
              ...item,
              ordemCompraData: row.ordemCompraData,
              ordemCompraUsuarioId: row.ordemCompraUsuarioId,
              empenhoGradeSeq: row.empenhoGradeSeq
            }}
          />
        )
      }
    ];

    return columns;
  }

  return (
    <Modal
      maxWidth='xl'
      fullWidth
      title='Ordem de Compra'
      open={item != null}
      onClose={handleClose}
    >
      <Stack sx={{ height: '80vh' }}>
        <Stack flex={1}>
          <AutoSizer>
            {({ width }) => (
              <AgTable<EmpenhoColomnsTable>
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
      <DescricaoOC
        open={openOc}
        onClose={() => setOpenOc(false)}
        descricao={item?.itemDescricao}
      />
    </Modal>
  );
}
