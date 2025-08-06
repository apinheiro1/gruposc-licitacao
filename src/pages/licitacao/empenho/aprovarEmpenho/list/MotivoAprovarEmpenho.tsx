import { AgColDef, AgTable, Button, Modal } from "gruposc-ui";
import { EmpenhoHistoricoItem } from "../../types/EmpenhoHistoricoItemTypes";
import { useEffect, useRef, useState } from "react";
import {
  IconButton,
  InputLabel,
  Stack,
  TextField,
  Tooltip,
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import AutoSizer from "react-virtualized-auto-sizer";
import dayjs from "dayjs";
import { BsFillCloudDownloadFill, BsTrashFill } from "react-icons/bs";
import { downloadBlobFile } from "@/utils/downloadBlobFile";
import { toast } from "react-toastify";
import LogAprovarEmpenhoService from "../../services/LogAprovarEmpenhoService";
import { EmpenhoItemAprovarPayload } from "./types/AprovarEmpenhoTypes";
import AprovarEmpenhoService from "../../services/AprovarEmpenhoService";
import { useFileToBase64 } from "@/hooks/useFileToBase64";
import { Box, Grid } from "@mui/system";

const USUARIO_AUTHENTICADO = "JOSE.NETO.EXT";

interface MotivoAprovarEmpenhoProps {
  item: EmpenhoHistoricoItem | null;
  approve: boolean;
  onClose: () => void;
}

export function MotivoAprovarEmpenho({
  item,
  approve,
  onClose,
}: MotivoAprovarEmpenhoProps) {
  const pageSize = 50;
  const [fileName, setFileName] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const { convert } = useFileToBase64();

  useEffect(() => {
    if (item) {
      setFileName("");
      setDescription("");
      setFile(null);
      setData([]);
    }
  }, [item]);

  function handleAttach() {
    if (!file) {
      toast.error("Informe o arquivo a ser anexado!");
      return;
    }

    const newItem = {
      id: Date.now(),
      dataCriacao: new Date(),
      nome: fileName,
      preview: URL.createObjectURL(file),
      file: file,
    };

    setData((prev) => [...prev, newItem]);
    setFile(null);
    setFileName("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleDelete(id: number) {
    setData((prev) => prev.filter((item) => item.id !== id));
  }

  function handleClear() {
    setFile(null);
    setFileName("");
    setData([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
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

      const mapped = data.map((d: any) => ({
        id: d.empenhoDoctoSeq,
        nome: `${d.empenhoDoctoNomeArquivo}${d.empenhoDoctoExtensao}`,
        dataCriacao: d.empenhoDoctoDataInclusao,
        usuarioId: d.usuarioId,
        isFromBackend: true,
        file: null,
      }));

      setCurrentPage(page);
      setData(mapped);
    } catch (e) {
      console.log("erro handleGetDataFiles", e);
    }
  }

  function handleDownloadFile(id: number) {
    const item = data.find((d) => d.id === id);
    downloadBlobFile(item.file, item.nome, item.file.type);
  }

  async function handleSave() {
    if (!description.trim()) {
      toast.error("Informe o motivo de aprovação!");
      return;
    }

    if (!item) {
      toast.error("Item inválido!");
      return;
    }

    const novoStatus = approve ? "APROVADO" : "REPROVADO";

    try {
      const documentos = await Promise.all(
        data.map(async (doc) => {
          let base64 = null;

          if (doc.file) {
            base64 = await convert(doc.file);
          }

          return {
            contratoLicitacaoId: item.contratoLicitacaoId,
            empenhoCodigoId: item.empenhoCodigoId,
            clienteId: item.clienteId,
            estabelecimentoId: item.estabelecimentoId,
            contratoLicitacaoSeq: item.contratoLicitacaoSeq,
            tipoPedidoId: item.tipoPedidoId,
            clienteIdFaturamento: item.clienteIdFaturamento,
            empenhoDoctoNomeArquivo: doc.nome,
            empenhoDoctoArquivo: base64,
            empenhoDoctoExtensao: doc.nome?.split(".").pop() ?? "pdf",
            empenhoDoctoDataInclusao: new Date().toISOString(),
            usuarioId: USUARIO_AUTHENTICADO,
            empenhoDoctObservacoes: "NF referente ao empenho",
          };
        })
      );

      const payload: EmpenhoItemAprovarPayload = {
        item: {
          empenhoCodigoId: item.empenhoCodigoId,
          contratoLicitacaoId: item.contratoLicitacaoId,
          contratoLicitacaoSeq: item.contratoLicitacaoSeq,
          clienteId: item.clienteId,
          clienteIdFaturamento: item.clienteIdFaturamento,
          estabelecimentoId: item.estabelecimentoId,
          tipoPedidoId: item.tipoPedidoId,
          itemId: item.itemId,
          tipoEnderecoId: item.tipoEnderecoId,
          empenhoGradeSeq: item.empenhoGradeSeq,
        },
        novoStatus,
        usuarioId: USUARIO_AUTHENTICADO,
        motivo: description.trim(),
        documentos,
      };

      await AprovarEmpenhoService.confirmApprove(payload);

      toast.success(
        novoStatus === "APROVADO"
          ? "Aprovação realizada com sucesso!"
          : "Reprovação realizada com sucesso!"
      );

      handleClose();
    } catch (error) {
      try {
        console.error("Erro ao salvar:", error.response.data.error);
        toast.warn(error.response.data.error.errors[0]);
      } catch (err) {
        toast.error("Erro ao salvar item.");
      }
    }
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
        cellRenderer: ({ data: row }) =>
          dayjs(row.empenhoDoctoDataInclusao).format("DD/MM/YYYY"),
      },
      {
        field: "nome",
        headerName: "NOME",
      },
      {
        field: "",
        headerName: "",
        maxWidth: 150,
        minWidth: 150,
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
        ),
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
        ),
      },
    ];
  }

  useEffect(() => {
    (window as any).__deleteRow = handleDelete;
  }, []);

  function handleFileChange(e) {
    const f = e.target.files?.[0] || null;
    setFile(f);
    if (f) setFileName(f.name);
  }

  function renderInputFile() {
    return (
      <Stack gap="2px">
        <InputLabel required>Arquivo</InputLabel>
        <input
          ref={fileInputRef}
          type="file"
          style={{ display: "none" }}
          onChange={handleFileChange}
          id="upload-button-file"
        />

        <label htmlFor="upload-button-file">
          <Button
            variant="outlined"
            component="span"
            startIcon={<UploadFileIcon />}
          >
            Selecionar Arquivo
          </Button>
        </label>
      </Stack>
    );
  }

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title={approve ? "Item divergente x Motivo aprovação" : "Item divergente x Motivo reprovação"}
      open={item !== null}
      onClose={handleClose}
      actions={
        <Stack
          direction="row"
          spacing={1}
          justifyContent="flex-end"
          sx={{ p: 2, pt: 0 }}
        >
          <Box display="inline-flex">
            <Button variant="outlined" onClick={handleClose}>
              Cancelar
            </Button>
          </Box>
          <Box display="inline-flex">
            <Button variant="contained" onClick={handleSave}>
              Salvar
            </Button>
          </Box>
        </Stack>
      }
    >
      <Stack style={{ flexGrow: 1, height: "100%" }} gap="16px">
        <Grid container columnSpacing={2} wrap="wrap">
          <Grid
            size={{
              lg: 6,
              md: 6,
              xs: 6,
            }}
          >
            <TextField
              label="Nome Arquivo"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid
            size={{
              lg: 6,
              md: 6,
              xs: 6,
            }}
          >
            <Stack direction="row" spacing={1}>
              {renderInputFile()}

              <Stack
                direction="row"
                spacing={1}
                marginTop="21px"
                justifyContent="center"
              >
                <Button variant="outlined" onClick={handleClear}>
                  Limpar
                </Button>
                <Button variant="contained" onClick={handleAttach}>
                  Anexar
                </Button>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        <Stack sx={{ flexGrow: 1 }}>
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

        <TextField
          label="Descrição / Motivo"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          multiline
          rows={3}
        />
      </Stack>
    </Modal>
  );
}
