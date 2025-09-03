// form/components/ProcessoAnexo.tsx
import { IconButton, Stack, Tooltip } from "@mui/material";
import dayjs from "dayjs";
import AutoSizer from "react-virtualized-auto-sizer";
import { AgColDef, AgTable, Modal } from "gruposc-ui";
import { useEffect, useState } from "react";
import { BsFillCloudDownloadFill, BsTrashFill } from "react-icons/bs";
import NovoEmpenhosService from "../../../services/NovoEmpenhosService";

type ProcessoParams = {
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  contratoLicitacaoSeq: number;
};

interface ProcessoAnexoProps {
  open: boolean;
  onClose: () => void;
  params?: ProcessoParams | null;
}

type Row = {
  id: number;
  contratoDoctoNomeArquivo: string;
  contratoDoctoExtensao: string;
  contratoDoctoDataEmissao?: string | null;
  usuarioId?: string;
  contratoDoctoObservacoes?: string;
};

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

      const raw = resp?.data;
      const parsed =
        typeof raw === "string" ? JSON.parse(raw) : raw ?? { data: [] };

      const list = Array.isArray(parsed?.data) ? parsed.data : [];

      const mapped: Row[] = list.map((r: any) => ({
        id: Number(r?.contratoDoctoSeq ?? 0),
        contratoDoctoNomeArquivo: String(r?.contratoDoctoNomeArquivo ?? ""),
        contratoDoctoExtensao: String(r?.contratoDoctoExtensao ?? ""),
        contratoDoctoDataEmissao: r?.contratoDoctoDataEmissao ?? null,
        usuarioId: String(r?.usuarioId ?? ""),
        contratoDoctoObservacoes: String(r?.contratoDoctoObservacoes ?? ""),
      }));

      const newData = p > page ? [...rows, ...mapped] : mapped;
      const hasNext =
        Boolean(parsed?.hasNextPage) || mapped.length === pageSize;
      const newCount = hasNext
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

  // function handleDownloadFile(id: number) {
  //   // TODO: plugar endpoint de download quando disponível.
  //   console.warn("Download não implementado. ID:", id);
  // }

  // function handleDeleteFile(id: number) {
  //   // Apenas local (sem endpoint de exclusão especificado)
  //   setRows(prev => prev.filter(r => r.id !== id));
  // }

  function getTableColumns(): AgColDef<Row>[] {
    return [
      {
        field: "contratoDoctoDataEmissao",
        headerName: "Data",
        minWidth: 120,
        cellRenderer: ({ value }) =>
          value ? dayjs(value).format("DD/MM/YYYY") : "-",
      },
      { field: "contratoDoctoNomeArquivo", headerName: "Nome", minWidth: 240 },
      {
        field: "contratoDoctoObservacoes",
        headerName: "Observações",
        flex: 1,
        minWidth: 240,
        cellRenderer: ({ value }) => value || "-",
      },
      { field: "usuarioId", headerName: "Usuário", minWidth: 140 },
      { field: "contratoDoctoExtensao", headerName: "Ext.", maxWidth: 90 },
      // {
      //   field: "download",
      //   headerName: "",
      //   maxWidth: 80,
      //   cellRenderer: ({ data }) => (
      //     <Tooltip title="Baixar arquivo">
      //       <IconButton onClick={() => handleDownloadFile(data.id)}>
      //         <BsFillCloudDownloadFill size={20} />
      //       </IconButton>
      //     </Tooltip>
      //   ),
      // },
      // {
      //   field: "delete",
      //   headerName: "",
      //   maxWidth: 80,
      //   cellRenderer: ({ data }) => (
      //     <Tooltip title="Excluir (local)">
      //       <IconButton onClick={() => handleDeleteFile(data.id)}>
      //         <BsTrashFill size={20} />
      //       </IconButton>
      //     </Tooltip>
      //   ),
      // },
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
              gridOptions={{ getRowId: p => String(p.data.id) }}
            />
          )}
        </AutoSizer>
      </Stack>
    </Modal>
  );
}

export default ProcessoAnexo;
