import { AgColDef, AgTable, Button, Modal } from "gruposc-ui";
import { EmpenhoHistoricoItem } from "../../types/EmpenhoHistoricoItemTypes"
import AutoSizer from 'react-virtualized-auto-sizer'
import { Chip, Stack, Tooltip } from '@mui/material'
import { useEffect, useState } from 'react'
import LogAprovarEmpenhoService from '../../services/LogAprovarEmpenhoService'
import dayjs from 'dayjs'
import { FaCircle } from 'react-icons/fa'
import { AprovarEmpenhoStatus } from '../../constants/AprovarEmpenhoConstants'

interface LogAprovarEmpenhoProps {
  item: EmpenhoHistoricoItem | null;
  onClose: () => void;
}

export function LogAprovarEmpenho({ item, onClose }: LogAprovarEmpenhoProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingData, setLoadingData] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (item) {
      setData([]);
      setCount(0);
      setCurrentPage(1);
      handleGetData(1);
    }
  }, [item]);

  function handleClose() {
    onClose?.();
  }

  async function handleGetData(page: number) {
      setLoadingData(true);

      try {
        const response = await LogAprovarEmpenhoService.list({
          contratoLicitacaoId: item.contratoLicitacaoId,
          clienteId: item.clienteId,
          estabelecimentoId: item.estabelecimentoId,
          contratoLicitacaoSeq: item.contratoLicitacaoSeq,
          empenhoCodigoId: item.empenhoCodigoId,
          tipoPedidoId: item.tipoPedidoId,
          clienteIdFaturamento: item.clienteIdFaturamento,
          itemId: String(item.itemId),
          tipoEnderecoId: String(item.tipoEnderecoId),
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

  function getTableColumns() {
      const columns: AgColDef<any>[] = [
        { field: "statusEmpenho", headerName: "Status", maxWidth: 200, minWidth: 200,
          cellRenderer: ({ data: row }) => {
            const statusValue = row?.statusEmpenho;

            let icon;
            let label = statusValue;

            if (statusValue === AprovarEmpenhoStatus.aprovado.value) {
              icon = (
                <FaCircle
                  size={14}
                  color="var(--mui-palette-primary-main)"
                  height="fill"
                />
              );
              label = AprovarEmpenhoStatus.aprovado.label;
            }

            if (statusValue === AprovarEmpenhoStatus.reprovado.value) {
              icon = (
                <FaCircle
                  size={14}
                  color="var(--mui-palette-error-600)"
                  height="fill"
                />
              );
              label = AprovarEmpenhoStatus.reprovado.label;
            }

            if (statusValue === AprovarEmpenhoStatus.aguardandoAprovacao.value) {
              icon = (
                <FaCircle
                  size={14}
                  color="var(--mui-palette-warning-main)"
                  height="fill"
                />
              );
              label = AprovarEmpenhoStatus.aguardandoAprovacao.label;
            }

            return <Chip icon={icon} label={label} size="small" variant="outlined" />;
          }
         },
        { field: "dataAprovacao", headerName: "Data Aprov / Repro", maxWidth: 200, minWidth: 200,
          cellRenderer: ({ data: row }) =>
                    dayjs(row.dataCriacao).format("DD/MM/YYYY"),
        },
        { field: "usuarioIdAprovacao", headerName: "Usuário aprovador", maxWidth: 200, minWidth: 200 },
        { field: "motivo", headerName: "Descrição / Motivo", maxWidth: 265, minWidth: 265,
          cellRenderer: ({ data: row }) => (
            <Tooltip title={row.motivo} placement="bottom">
              <span>{row.motivo}</span>
            </Tooltip>
          ),
         },
      ];

      return columns;
  }

  return (
    <Modal
        maxWidth="md"
        fullWidth
        title="Log de Aprovação e Reprovação"
        open={item != null}
        onClose={handleClose}
      >
       <Stack sx={{ height: "75vh" }}>
        <AutoSizer>
          {({ height, width }) => (
            <AgTable
              columnDefs={getTableColumns()}
              rowData={data}
              totalCount={1}
              paginationType="infinite"
              onGetData={handleGetData}
              loading={loadingData}
              pageSize={pageSize}
              page={currentPage}
              autoFireFirstTime={false}
              height={150}
              width={width}
            />
          )}
        </AutoSizer>
      </Stack>
    </Modal>
  );
}
