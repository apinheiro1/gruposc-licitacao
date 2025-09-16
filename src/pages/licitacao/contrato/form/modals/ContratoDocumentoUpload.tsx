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
  DialogConfirm,
  ICellRendererParams,
  InputControl,
  Modal,
  useDialogConfirm,
} from "gruposc-ui";
import { useCallback, useMemo, useRef, useState } from "react";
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

  const dialog = useDialogConfirm<{ index: number }>();

  const { control, watch, handleSubmit, setValue, getValues, reset } =
    useForm<ContratoDocumentoFormData>({
      resolver: zodResolver(ContratoDocumentoSchema),
    });

  function handleClose() {
    onClose?.();
  }

  function handleAttach() {
    if (file != null) {
      const { nome, obs } = getValues();
      const nameSplited = file.name.split(".");

      const reader = new FileReader();
      reader.onload = async () => {
        const result = reader.result as string;
        const base64 = result.split(",")[1];

        onAddDocumento({
          file: file,
          clienteDocumentoArquivo: base64,
          clienteDocumentoArquivoExtensao: `.${nameSplited.at(-1)}`,
          clienteDocumentoNomeArquivo: nome,
          clienteDocumentoObservacoes: obs ?? "",
        });

        handleClear();
      };
      reader.readAsDataURL(file);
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

  function handleDownload(doc: ContratoLicitacaoDocumentoFormApi) {
    try {
      const base64 = doc.clienteDocumentoArquivo;
      const byteCharacters = atob(base64);
      const byteNumbers = new Array(byteCharacters.length);

      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);

      const blob = new Blob([byteArray], {
        type: "application/octet-stream",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${doc.clienteDocumentoNomeArquivo}${doc.clienteDocumentoArquivoExtensao}`;
      link.click();

      URL.revokeObjectURL(url);
    } catch (err) {
      toast.error("Erro ao baixar o arquivo");
      console.error(err);
    }
  }

  const handleOnConfirmDelete = useCallback(() => {
    if (dialog.data) {
      onDelete(dialog.data.index);
      dialog.handleClose();
    }
  }, [dialog, onDelete]);

  const renderedDialogConfirmDelete = useMemo(() => {
    const description = "Você tem certeza de que deseja excluir o documento?";
    return (
      <DialogConfirm
        open={dialog.open}
        title="Excluir"
        description={description}
        buttonCancelText="Não"
        buttonConfirmText="Sim"
        buttonConfirmVariant="contained"
        onCancel={dialog.handleClose}
        onConfirm={handleOnConfirmDelete}
        maxWidth="xs"
      />
    );
  }, [dialog.open, handleOnConfirmDelete]);

  const columns: AgColDef<ContratoLicitacaoDocumentoFormApi>[] = [
    {
      field: "clienteDocumentoDataCadastro",
      headerName: "Data",
      flex: 0,
      width: 120,
      cellRenderer: ({ data }) => {
        const date = data?.clienteDocumentoDataCadastro
          ? dayjs(data.clienteDocumentoDataCadastro)
          : dayjs(); // pega a data de hoje
        return date.format("DD/MM/YYYY");
      },
    },
    { field: "clienteDocumentoNomeArquivo", headerName: "Nome" },
    { field: "clienteDocumentoObservacoes", headerName: "Observações" },
    {
      field: "contratoLicitacaoId",
      headerName: "Ações",
      flex: 0,
      width: 120,
      cellRenderer: ({
        data, node: { rowIndex },
      }: ICellRendererParams<ContratoLicitacaoDocumentoFormApi>) => (
        <Stack direction="row" gap="4px">
          <Tooltip title="Download">
            <IconButton color="primary" onClick={() => handleDownload(data)}>
              <PiDownloadSimple size={20} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Remover">
            <IconButton color="primary" onClick={() => dialog.handleOpen({ index: rowIndex })}>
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
        {renderedDialogConfirmDelete}
      </Stack>
    </Modal>
  );
}
