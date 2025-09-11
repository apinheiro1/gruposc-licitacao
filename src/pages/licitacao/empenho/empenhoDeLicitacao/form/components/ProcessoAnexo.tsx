import { IconButton, Stack, Tooltip } from "@mui/material";
import dayjs from "dayjs";
import AutoSizer from "react-virtualized-auto-sizer";
import { AgColDef, AgTable, Modal } from "gruposc-ui";
import { useEffect, useState } from "react";
import NovoEmpenhosService from "../../../services/NovoEmpenhosService";
import { ProcessoAnexoProps, Row } from "../../../types/ProcessoTypes";
import { downloadBlobFile } from "@/utils/downloadBlobFile";
import { BsFillCloudDownloadFill } from "react-icons/bs";


export function ProcessoAnexo({ open, onClose, params }: ProcessoAnexoProps) {
  const pageSize = 50;
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<Row[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    setRows([]);
    setCount(0);
    setPage(1);
    handleGetDataFiles(1);
  }, [open, params?.contratoLicitacaoId, params?.contratoLicitacaoSeq]);

  async function handleGetDataFiles(p: number) {
    if (!open || !params) return;
    setLoading(true);

    try {
      const resp = await NovoEmpenhosService.carregarDadosAnexo({
        ...params,
        pageNumber: Math.max(p - 1, 0),
        pageSize,
      });


      const list = resp?.data ?? [];
      const hasNextPage = resp?.hasNextPage ?? false;

      const mapped: Row[] = list.map((r: any) => ({
        clienteId: Number(r?.clienteId ?? 0),
        contratoLicitacaoId: String(r?.contratoLicitacaoId ?? ""),
        contratoLicitacaoSeq: Number(r?.contratoLicitacaoSeq ?? 0),
        estabelecimentoId: String(r?.estabelecimentoId ?? ""),
        contratoDoctoSeq: Number(r?.contratoDoctoSeq ?? 0),
        contratoDoctoNomeArquivo: String(r?.contratoDoctoNomeArquivo ?? ""),
        contratoDoctoExtensao: String(r?.contratoDoctoExtensao ?? ""),
        contratoDoctoDataEmissao: r?.contratoDoctoDataEmissao ?? null,
        usuarioId: String(r?.usuarioId ?? ""),
        contratoDoctoObservacoes: String(r?.contratoDoctoObservacoes ?? ""),
        contratoDoctoArquivo: r?.contratoDoctoArquivo ?? null,
      }));

      console.log("Mapped rows:", mapped);

      const newData = p > page ? [...rows, ...mapped] : mapped;
      const newCount = hasNextPage
        ? pageSize * p + 1
        : (p - 1) * pageSize + mapped.length;

      setRows(newData);
      setCount(newCount);
      setPage(p);
    } catch (e) {
      console.error("Erro ao carregar anexos do contrato", e);
    } finally {
      setLoading(false);
    }
  }


function handleDownloadFile(row: Row) {
  if (!row.contratoDoctoArquivo) {
    console.warn("Arquivo não disponível no row", row);
    return;
  }

  const byteCharacters = atob(row.contratoDoctoArquivo);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);

  const blob = new Blob([byteArray], { type: "application/octet-stream" });
  const fileName = `${row.contratoDoctoNomeArquivo}${row.contratoDoctoExtensao}`;
  downloadBlobFile(blob, fileName, blob.type);
}


  // function handleDeleteFile(id: number) {
  //   // Apenas local (sem endpoint de exclusão especificado)
  //   setRows(prev => prev.filter(r => r.id !== id));
  // }

  function getTableColumns(): AgColDef<Row>[] {
    return [
      { field: "contratoLicitacaoId", headerName: "Licitação", minWidth: 150 },
      { field: "clienteId", headerName: "Cliente ID", minWidth: 120 },
      { field: "estabelecimentoId", headerName: "Estabelecimento", minWidth: 150 },
      { field: "contratoLicitacaoSeq", headerName: "Seq. Licitação", minWidth: 120 },
      { field: "contratoDoctoSeq", headerName: "Seq. Documento", minWidth: 120 },
      {
        field: "contratoDoctoNomeArquivo",
        headerName: "Nome do Arquivo",
        minWidth: 240,
      },
      {
        field: "contratoDoctoExtensao",
        headerName: "Extensão",
        maxWidth: 90,
      },
      {
        field: "contratoDoctoDataEmissao",
        headerName: "Data Emissão",
        minWidth: 140,
        cellRenderer: ({ value }) =>
          value ? dayjs(value).format("DD/MM/YYYY") : "-",
      },
      {
        field: "usuarioId",
        headerName: "Usuário",
        minWidth: 140,
      },
      {
        field: "contratoDoctoObservacoes",
        headerName: "Observações",
        flex: 1,
        minWidth: 240,
        cellRenderer: ({ value }) => value || "-",
      },
      {
        field: undefined,
        headerName: "",
        maxWidth: 80,
        cellRenderer: ({ data }) => (
          <Tooltip title="Baixar arquivo">
            <IconButton
              onClick={() => handleDownloadFile(data)}
              sx={{
                transition: "transform 0.2s ease-in-out",
                color: "text.secondary",
                "&:hover": {
                  transform: "scale(1.2)",
                  color: "primary.main",
                },
              }}
            >
              <BsFillCloudDownloadFill size={20} />
            </IconButton>
          </Tooltip>
        ),
      }
    ];
  }


  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Contrato X Documentos"
      open={open}
      onClose={onClose}
    >
      <Stack style={{ flexGrow: 1, height: "100%" }}>
        <AutoSizer>
          {({ width, height }) => (
            <AgTable<Row>
              columnDefs={getTableColumns()}
              rowData={rows}
              totalCount={count}
              paginationType="infinite"
              onGetData={handleGetDataFiles}
              pageSize={pageSize}
              page={page}
              autoFireFirstTime={true}
              height={height}
              minHeight={height}
              width={width}
              loading={loading}
              gridOptions={{ getRowId: p => String(p.data.clienteId) }}
            />
          )}
        </AutoSizer>
      </Stack>
    </Modal>
  );
}

export default ProcessoAnexo;
