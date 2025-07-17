
import { AgColDef, AgTable, Modal } from "gruposc-ui";
import { useState } from "react";
import { Stack } from "@mui/material";
import AutoSizer from 'react-virtualized-auto-sizer'
import dayjs from 'dayjs'
import EmpenhosHistoricoService from '../../../services/EmpenhosHistoricoService'
import { EmpenhosHistoricoApiList } from '../../../types/EmpenhosHistoricoTypes'

interface EmpenhoHistoricoProps {
  open: boolean;
  onClose: () => void;
}

export function EmpenhoHistorico({ open, onClose }: EmpenhoHistoricoProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [count, setCount] = useState(0);

  async function handleGetData(page: number) {
      setLoadingData(true);

      try {
        const response = await EmpenhosHistoricoService.list();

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
    const columns: AgColDef<EmpenhosHistoricoApiList, any>[] = [
        {
            field: "dataHora",
            headerName: "Data/Hora",
            cellRenderer: ({ data: row }) => dayjs(row.empenhoDoctoDataInclusao).format("DD/MM/YYYY"),
        },
        {
            field: "usuario",
            headerName: "Usuario",
        },
        {
            field: "empenhoStatusId",
            headerName: "Status",
        },
        {
            field: "registros",
            headerName: "Registros",
        },
    ];

    return columns;
  }

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      title="Historico"
      open={open}
      onClose={handleClose}
    >
      <Stack direction="column" spacing={2} height={400}>
        <AutoSizer>
          {({ width, height }) => (
            <AgTable<EmpenhosHistoricoApiList>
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
