import { AgColDef, AgTable, Button, Modal } from "gruposc-ui";
import { AprovarEmpenhoApiList } from "../../types/AprovarEmpenhoTypes";
import AutoSizer from 'react-virtualized-auto-sizer'
import { IconButton, Stack } from '@mui/material'
import { useState } from 'react'
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2'
import LogAprovarEmpenhoService from '../../services/LogAprovarEmpenhoService'
import dayjs from 'dayjs'

interface LogAprovarEmpenhoProps {
  item: AprovarEmpenhoApiList | null;
  onClose: () => void;
}

export function LogAprovarEmpenho({ item, onClose }: LogAprovarEmpenhoProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingData, setLoadingData] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const [count, setCount] = useState(0);

  function handleClose() {
    onClose?.();
  }

  async function handleGetData(page: number) {
      setLoadingData(true);

      try {
        const response = await LogAprovarEmpenhoService.list();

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
        { field: "usuarioId", headerName: "Status", maxWidth: 200, minWidth: 200 },
        { field: "aproFinDataAprovacao", headerName: "Data Aprov / Repro", maxWidth: 200, minWidth: 200,
          cellRenderer: ({ data: row }) =>
                    dayjs(row.dataCriacao).format("DD/MM/YYYY"),
        },
        { field: "status", headerName: "Usuário aprovador", maxWidth: 200, minWidth: 200 },
        { field: "motivo", headerName: "Descrição / Motivo", maxWidth: 200, minWidth: 200 },
        {
          field: "MUDAR",
          headerName: "",
          maxWidth: 50, minWidth: 50,
          cellRenderer: ({ data: row, node: { rowIndex } }) => {
              return (
                <Stack
                  direction="row"
                  gap="4px"
                  justifyContent="center"
                  alignItems="center"
                >
                  <IconButton >
                    <HiOutlineMagnifyingGlass />
                  </IconButton>
                </Stack>
              );
          },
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
              //loading={loadingData}
              pageSize={pageSize}
              page={currentPage}
              autoFireFirstTime={false}
              height={height}
              width={width}
            />
          )}
        </AutoSizer>
      </Stack>
    </Modal>
  );
}
