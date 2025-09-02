import { zodResolver } from "@hookform/resolvers/zod";
import {
  Grid2 as Grid,
  IconButton,
  InputLabel,
  Tooltip,
} from "@mui/material";
import { Stack } from "@mui/system";
import {
  AgColDef,
  AgTable,
  Button,
  ICellRendererParams,
  InputControl,
  Modal,
} from "gruposc-ui";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import AutoSizer from "react-virtualized-auto-sizer";
import {
  ContratoLicitacaoDocumentoFormApi,
} from "../../types/ContratoTypes";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import {
  ContratoDocumentoFormData,
  ContratoDocumentoSchema,
} from "../ContratoForm.Schema";
import dayjs from "dayjs";
import { BsTrashFill } from "react-icons/bs";
import { PiDownloadSimple } from "react-icons/pi";
import { toast } from "react-toastify";

interface ContratoDocumentoUploadProps {
  open: boolean;
  onClose: () => void;
  documentosList: ContratoLicitacaoDocumentoFormApi[];
  onAddDocumento: (doc: ContratoLicitacaoDocumentoFormApi) => void;
  onDelete: (index: number) => void;
}

export function ContratoDocumentoUpload({
  open,
  onClose,
  documentosList,
  onAddDocumento,
  onDelete,
}: ContratoDocumentoUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);

  const { control, watch, handleSubmit, setValue, getValues, reset } =
    useForm<ContratoDocumentoFormData>({
      resolver: zodResolver(ContratoDocumentoSchema),
    });

  function handleClose() {
    onClose?.();
  }

  function handleAttach() {
    if (file != null) {
      console.log("Fazer upload", file, getValues());

      const { nome, obs } = getValues();
      const nameSplited = file.name.split(".");

      const reader = new FileReader();
      reader.onload = async () => {
        const arrayBuffer = reader.result as ArrayBuffer;
        const bytes = new Uint8Array(arrayBuffer);

        onAddDocumento({
          file: file,
          contratoDoctoArquivo: Array.from(bytes),
          contratoDoctoDataEmissao: dayjs().format("YYYY-MM-DD"),
          contratoDoctoExtensao: `.${nameSplited.at(-1)}`,
          contratoDoctoNomeArquivo: nome,
          contratoDoctoObservacoes: obs ?? "",
        });

        handleClear();
      };
      reader.readAsArrayBuffer(file);
    } else {
      toast.error("Selecione o arquivo a ser anexado!");
    }
  }
  function handleClear() {
    setFile(null);
    reset({
      nome: "",
      obs: "",
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleFileChange(e) {
    const f = e.target.files?.[0] || null;

    setFile(f);

    if (f) {
      setValue("nome", f.name.split(".")[0]);
    }
  }

  const columns: AgColDef<ContratoLicitacaoDocumentoFormApi>[] = [
    {
      field: "contratoDoctoDataEmissao",
      headerName: "Data",
      flex: 0,
      width: 120,
    },
    { field: "contratoDoctoNomeArquivo", headerName: "Nome" },
    { field: "contratoDoctoObservacoes", headerName: "Observações" },
    {
      field: "contratoLicitacaoId",
      headerName: "Ações",
      flex: 0,
      width: 120,
      cellRenderer: ({
        node: { rowIndex },
      }: ICellRendererParams<ContratoLicitacaoDocumentoFormApi>) => (
        <Stack direction="row" gap="4px">
          <Tooltip title="Download">
            <IconButton color="primary" onClick={() => {}}>
              <PiDownloadSimple size={20} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Remover">
            <IconButton color="primary" onClick={() => onDelete?.(rowIndex)}>
              <BsTrashFill size={18} />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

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
            {file != null ? file.name : "Selecionar Arquivo"}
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
      title="Contrato X Documentos"
      open={open}
      onClose={handleClose}
      actions={[
        <Button variant="outlined" onClick={handleClose}>
          Fechar
        </Button>,
      ]}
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
            <InputControl
              control={control}
              name="nome"
              label="Nome Arquivo"
              fullWidth
            />
            {renderInputFile()}
          </Grid>
          <Grid
            size={{
              lg: 6,
              md: 6,
              xs: 6,
            }}
          >
            <Stack direction="row" spacing={1}>
              <InputControl
                control={control}
                name="obs"
                label="Observações"
                fullWidth
                multiline
                minRows={3}
              />
            </Stack>
          </Grid>
        </Grid>
        <Stack direction="row" spacing={1} justifyContent="center">
          <Button variant="outlined" onClick={handleClear}>
            Limpar
          </Button>
          <Button variant="contained" onClick={handleSubmit(handleAttach)}>
            Anexar
          </Button>
        </Stack>

        <Stack sx={{ flexGrow: 1 }}>
          <AutoSizer>
            {({ width, height }) => (
              <AgTable<ContratoLicitacaoDocumentoFormApi>
                columnDefs={columns}
                rowData={documentosList}
                paginationType="infinite"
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
