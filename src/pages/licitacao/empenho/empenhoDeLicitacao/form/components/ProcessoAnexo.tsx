import { AgColDef, AgTable, Modal } from "gruposc-ui";
import { EmpenhoHistoricoItem } from "../../../types/EmpenhoHistoricoItemTypes";
import { useRef, useState } from "react";
import { IconButton, Stack, Tooltip } from "@mui/material";
import AutoSizer from 'react-virtualized-auto-sizer'
import dayjs from 'dayjs'
import { BsFillCloudDownloadFill, BsTrashFill } from 'react-icons/bs'
import { downloadBlobFile } from '@/utils/downloadBlobFile'
import LogAprovarEmpenhoService from '../../../services/LogAprovarEmpenhoService'

interface ProcessoAnexoProps {
  item: EmpenhoHistoricoItem | null;
  onClose: () => void;
}

export function ProcessoAnexo({ item, onClose }: ProcessoAnexoProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleGetDataFiles(page: number) {

    try {
      const response = await LogAprovarEmpenhoService.listDataFiles({
        contratoLicitacaoId: item.contratoLicitacaoId,
        clienteId: item.clienteId,
        estabelecimentoId: item.estabelecimentoId,
        contratoLicitacaoSeq: item.contratoLicitacaoSeq,
        tipoPedidoId: item.tipoPedidoId,
        empenhoCodigoId: item.empenhoCodigoId,
        clienteIdFaturamento: item.clienteIdFaturamento,
      });

      const { data } = response;

      const mapped = data.map((d: any) => ({
        id: d.empenhoDoctoSeq,
        nome: `${d.empenhoDoctoNomeArquivo}${d.empenhoDoctoExtensao}`,
        dataCriacao: d.empenhoDoctoDataInclusao,
        usuarioId: d.usuarioId,
        isFromBackend: true,
        file: null,
        observacoes: d.observacoes || "",
      }));

      setCurrentPage(page);
      setData(mapped);
    } catch (e) {
      console.log("erro handleGetDataFiles", e);
    }
  }

  function handleDownloadFile(id: number) {
    const item = data.find((d) => d.id === id);
    downloadBlobFile(item.file, item.nome, item.file.type)
  }

  function handleClose() {
    onClose?.();
  }

  function handleDeleteFile(id: number) {
    setData((prev) => prev.filter((item) => item.id !== id));
  }

  function getTableColumns(): AgColDef<any>[] {
    return [
      {
        field: "empenhoDoctoDataInclusao",
        headerName: "DATA",
        cellRenderer: ({ data: row }) => dayjs(row.empenhoDoctoDataInclusao).format("DD/MM/YYYY"),
      },
      {
        field: "nome",
        headerName: "NOME",
      },
      {
        field: "observacoes",
        headerName: "OBSERVAÇÕES",
        flex: 1,
        minWidth: 200,
        cellRenderer: ({ data: row }) => row.observacoes || "-",
      },
      { field: "", headerName: "", maxWidth: 150, minWidth: 150,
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
      {
        field: "id",
        headerName: "",
        maxWidth: 80,
        cellRenderer: ({ data: row }) => (
          <Tooltip title="Excluir">
          <IconButton
            onClick={() => handleDeleteFile(row.id)}
            sx={{
              transition: "transform 0.2s ease-in-out",
              color: "text.secondary",
              "&:hover": {
                transform: "scale(1.2)",
                color: "primary.main",
              },
            }}
          >
            <BsTrashFill size={25} />
          </IconButton>
        </Tooltip>
        )
      }
    ];
  }

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Contrato X Documentos"
      open={item !== null}
      onClose={handleClose}
    >
        <Stack style={{ flexGrow: 1, height: "100%" }}>
          <AutoSizer>
            {({ width, height }) => (
              <AgTable
                columnDefs={getTableColumns()}
                rowData={data}
                totalCount={1}
                paginationType="infinite"
                onGetData={handleGetDataFiles}
                pageSize={pageSize}
                page={currentPage}
                autoFireFirstTime={false}
                height={height}
                minHeight={height}
                width={width}
              />
            )}
          </AutoSizer>
        </Stack>
    </Modal>
  );
}
