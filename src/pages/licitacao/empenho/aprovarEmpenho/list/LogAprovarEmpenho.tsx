import { AgColDef, AgTable, Modal } from "gruposc-ui";
import { EmpenhoHistoricoItem } from "../../types/EmpenhoHistoricoItemTypes";
import AutoSizer from "react-virtualized-auto-sizer";
import { Chip, IconButton, Stack, Tooltip } from "@mui/material";
import { useEffect, useState } from "react";
import LogAprovarEmpenhoService from "../../services/LogAprovarEmpenhoService";
import dayjs from "dayjs";
import { FaCircle } from "react-icons/fa";
import { AprovarEmpenhoStatus } from "../../constants/AprovarEmpenhoConstants";
import { BsFillCloudDownloadFill } from "react-icons/bs";
import { downloadBlobFile } from "@/utils/downloadBlobFile";
import { LogAprovarEmpenhoDataUser } from "./types/LogAprovarEmpenhoTypes";

interface LogAprovarEmpenhoProps {
  item: EmpenhoHistoricoItem | null;
  onClose: () => void;
}

export function LogAprovarEmpenho({ item, onClose }: LogAprovarEmpenhoProps) {
  const pageSize = 50;
  const [currentPage, setCurrentPage] = useState(1);
  const [dataUser, setDataUser] = useState([]);
  const [dataFiles, setDataFiles] = useState([]);

  useEffect(() => {
    if (item) {
      setDataUser([]);
      setDataFiles([]);
      setCurrentPage(1);
      handleGetDataUser(1);
    }
  }, [item]);

  function handleClose() {
    onClose?.();
  }

  async function handleGetDataUser(page: number) {
    try {
      const response = await LogAprovarEmpenhoService.listDataUser({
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

      const { data } = response;

      setCurrentPage(page);
      setDataUser(data);
    } catch (e) {
      console.log("erro handleGetDataUser", e);
    }
  }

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
      setCurrentPage(page);
      setDataFiles(data);
    } catch (e) {
      console.log("erro handleGetDataFiles", e);
    }
  }

  async function handleDownloadFile(data) {
    try {
      const response = await LogAprovarEmpenhoService.downloadDataFile({
        contratoLicitacaoId: data.contratoLicitacaoId,
        clienteId: data.clienteId,
        estabelecimentoId: data.estabelecimentoId,
        contratoLicitacaoSeq: data.contratoLicitacaoSeq,
        tipoPedidoId: data.tipoPedidoId,
        empenhoCodigoId: data.empenhoCodigoId,
        clienteIdFaturamento: data.clienteIdFaturamento,
        empenhoDoctoSeq: data.empenhoDoctoSeq,
      });

      const nome = `${data.empenhoDoctoNomeArquivo}${data.empenhoDoctoExtensao}`;
      const mimeType = response.type || "application/octet-stream";

      downloadBlobFile(response, nome, mimeType);
    } catch (e) {
      console.log("erro handleDownloadFile", e);
    }
  }

  function getTableColumnsDataUser() {
    const columns: AgColDef<LogAprovarEmpenhoDataUser>[] = [
      {
        field: "statusEmpenho",
        headerName: "Status",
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

          return (
            <Chip icon={icon} label={label} size="small" variant="outlined" />
          );
        },
      },
      {
        field: "dataAprovacao",
        headerName: "Data Aprov / Repro",
        cellRenderer: ({ data: row }) =>
          dayjs(row.dataCriacao).format("DD/MM/YYYY"),
      },
      { field: "usuarioIdAprovacao", headerName: "Usuário aprovador" },
      {
        field: "motivo",
        headerName: "Descrição / Motivo",
        maxWidth: 500,
        minWidth: 500,
        cellRenderer: ({ data: row }) => (
          <Tooltip title={row.motivo} placement="bottom">
            <span>{row.motivo}</span>
          </Tooltip>
        ),
      },
    ];

    return columns;
  }

  function getTableColumnsDataFiles() {
    const columns: AgColDef<any>[] = [
      {
        field: "empenhoDoctoDataInclusao",
        headerName: "Data",
        cellRenderer: ({ data: row }) =>
          dayjs(row.dataCriacao).format("DD/MM/YYYY"),
      },
      { field: "usuarioId", headerName: "Nome" },
      {
        field: "",
        headerName: "",
        maxWidth: 150,
        minWidth: 150,
        cellRenderer: ({ data: row }) => (
          <Tooltip title="Baixar arquivo">
            <IconButton
              onClick={() => handleDownloadFile(row)}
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
        ),
      },
    ];

    return columns;
  }

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Log de Aprovação e Reprovação"
      open={item != null}
      onClose={handleClose}
    >
      <Stack style={{ flexGrow: 1, height: "100%" }} gap="16px">
        <Stack flex={1}>
          <AutoSizer>
            {({ height, width }) => (
              <AgTable<LogAprovarEmpenhoDataUser>
                columnDefs={getTableColumnsDataUser()}
                rowData={dataUser}
                totalCount={1}
                paginationType="infinite"
                onGetData={handleGetDataUser}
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
        <Stack flex={1}>
          <AutoSizer>
            {({ height, width }) => (
              <AgTable
                columnDefs={getTableColumnsDataFiles()}
                rowData={dataFiles}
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
      </Stack>
    </Modal>
  );
}
