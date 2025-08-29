import dayjs from 'dayjs'
import {
    AgColDef,
    AgTable,
    Modal
} from 'gruposc-ui'
import { useEffect, useState } from 'react'
import AutoSizer from 'react-virtualized-auto-sizer'
import EmpenhosService from '../../../services/EmpenhosService'
import { ClientesEmpenhoApiList } from '../../../types/ClientesEmpenhoTypes'
import { DataEmpenhoList } from '../../../types/EmpenhosContratoItemTypes'

interface EmpenhoHistoricoProps {
  open: boolean;
  onClose: () => void;
  item?: DataEmpenhoList | null;
}

const defaultFilters: any = {
};

export function VisualizarPedidos({ open, onClose, item }) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState<ClientesEmpenhoApiList[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    handleGetData(1)
  }, [item]);

  function handleClose() {
    onClose?.();
  }

  function getTableColumns() {
    const columns: AgColDef<any>[] = [
        {
        field: 'pedidoId',
        headerName: 'Código',
        maxWidth: 100,
        },
        {
        field: 'estabelecimentoId',
        headerName: 'CD',
        maxWidth: 70,
        },
        {
        field: 'clienteRazaoSocial',
        headerName: 'Cliente',
        },
        {
        field: 'pedidoItemQuantidade',
        headerName: 'Qtd',
        maxWidth: 70,
        },
        {
        field: 'usuarioNome',
        headerName: 'Usuário',
        },
        {
        field: 'pedidoData',
        headerName: 'Data do Pedido',
        cellRenderer: ({ data: row }) =>
            dayjs(row.pedidoData).format('DD/MM/YYYY'),
        },
        {
        field: 'transportadoraNome',
        headerName: 'Transportadora',
        },
        {
        field: 'pedidoDataEntregaPrevista',
        headerName: 'Data Previsão',
        cellRenderer: ({ data: row }) =>
            dayjs(row.pedidoDataEntregaPrevista).format('DD/MM/YYYY'),
        },
        {
        field: 'pedidoSituacao',
        headerName: 'Status',
        maxWidth: 100,
        },
        {
        field: 'endereco',
        headerName: 'Tipo de endereço / Endereço',
        },
    ];

    return columns;
    }


  async function handleGetData(page: number) {
    setLoadingData(true);

    try {
      const response = await EmpenhosService.pedidosVinculado({
          clienteId : item.clienteId,
          contratoLicitacaoSeq : item.contratoLicitacaoSeq ,
          clienteIdFaturamento : item.clienteIdFaturamento ,
          itemId : item.itemId ,
          contratoLicitacaoId : item.contratoLicitacaoId ,
          estabelecimentoId : item.estabelecimentoId ,
          empenhoCodigoId: item.empenhoCodigoId,
          tipoPedidoId : item.tipoPedidoId,
          tipoEnderecoId : item.tipoEnderecoId,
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
