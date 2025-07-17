import { AgColDef, AgTable, Modal } from "gruposc-ui";
import { IconButton, Stack, Tooltip } from '@mui/material'
import { useEffect, useState } from 'react'
import AutoSizer from 'react-virtualized-auto-sizer'
import { BsFillCloudDownloadFill } from 'react-icons/bs'
import { FaSync } from 'react-icons/fa'
import dayjs from 'dayjs'

interface OcEmpenhoProps {
  item: any;
  onClose: () => void;
}

export function OcEmpenho({ item, onClose }: OcEmpenhoProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [dataUser, setDataUser] = useState([]);
  const [dataFiles, setDataFiles] = useState([]);

  function handleClose() {
    onClose?.();
  }

    async function handleGetData(page: number) {

      try {
      /* const response = await OcEmpenhoService.listDataUser({
          contratoLicitacaoId: item.contratoLicitacaoId,
          clienteId: item.clienteId,
          estabelecimentoId: item.estabelecimentoId,
          contratoLicitacaoSeq: item.contratoLicitacaoSeq,
          empenhoCodigoId: item.empenhoCodigoId,
          tipoPedidoId: item.tipoPedidoId,
          clienteIdFaturamento: item.clienteIdFaturamento,
          itemId: String(item.itemId),
          tipoEnderecoId: String(item.tipoEnderecoId),
        });*/

        //const { data} = response;

        setCurrentPage(page);
        //setDataUser(data);
      } catch (e) {
        console.log("erro handleGetData", e);
      }
    }

    function getTableColumns() {
        const columns: AgColDef<any>[] = [
            { field: 'MUDAR', headerName: 'Empenho Grade Seq', width: 100 },
            { field: 'MUDAR', headerName: 'OC', width: 100,
              cellRenderer: ({ data: row }) => row.ocEmpenhoSeq || "S/Nº",
             },
            { field: 'MUDAR', headerName: 'Emissor', width: 100 },
            { field: 'MUDAR', headerName: 'Data', width: 100 },
            { field: 'MUDAR', headerName: '', width: 100,
              cellRenderer: ({ data: row }) => dayjs().format("DD/MM/YYYY"),
             },
            { field: 'MUDAR', headerName: '', width: 50,
                cellRenderer: ({ data: row }) => (
                    <Tooltip title="Baixar arquivo">
                    <IconButton
                      onClick={() => handleDownloadFile(row.id)}
                      sx={{
                        transition: "transform 0.2s ease-in-out",
                        color: "text.secondary",
                        "&:hover": {
                          transform: "scale(1.2)",
                          color: "primary.main",
                        },
                      }}
                    >
                      <BsFillCloudDownloadFill size={25} />
                    </IconButton>
                  </Tooltip>
                  )
             },
            { field: 'MUDAR', headerName: '', width: 50,
                cellRenderer: ({ data: row }) => (
                    <Tooltip title="Sincronizar dados">
                      <IconButton
                        onClick={() => handleSync(row.id)}
                        sx={{
                          transition: "transform 0.2s ease-in-out",
                          color: "text.secondary",
                          "&:hover": {
                            transform: "rotate(90deg) scale(1.2)",
                            color: "primary.main",
                          },
                        }}
                      >
                        <FaSync size={25} />
                      </IconButton>
                    </Tooltip>
                  )
             },
        ];

        return columns;
    }

  return (
    <Modal
        maxWidth="xl"
        fullWidth
        title="Oedem de Compra"
        open={item != null}
        onClose={handleClose}
   >
    <Stack sx={{ height: "80vh" }}>
      <Stack flex={1}>
        <AutoSizer>
        {({ width }) => (
            <AgTable
            columnDefs={getTableColumns()}
            rowData={[]}
            totalCount={1}
            paginationType="infinite"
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
function handleDownloadFile (id: any): void {
    throw new Error('Function not implemented.')
}

function handleSync (id: any): void {
    throw new Error('Function not implemented.')
}

