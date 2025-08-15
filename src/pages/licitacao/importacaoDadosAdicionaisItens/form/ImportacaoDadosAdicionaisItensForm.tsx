import {
  Button,
  Card,
  InputControl,
  InputNumberControl,
  Modal,
} from "gruposc-ui";
import { Box, Grid, Stack } from "@mui/system";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ImportacaoDadosAdicionaisItensFormDataSchema,
  importacaoDadosAdicionaisItensFormSchema,
} from "./ImportacaoDadosAdicionaisItensForm.Schema";
import ImportacaoDadosAdicionaisItensService from "../services/ImportacaoDadosAdicionaisItensService";
import {
  ImportacaoDadosAdicionaisItensApiList,
  ImportacaoDadosAdicionaisItensFormData,
} from "../types/ImportacaoDadosAdicionaisItensTypes";
import { useEffect } from "react";

interface ImportacaoDadosAdicionaisItensFormProps {
  open: boolean;
  onClose: () => void;
  item: ImportacaoDadosAdicionaisItensApiList;
}

const defaultFilters: ImportacaoDadosAdicionaisItensFormDataSchema = {
  itemId: undefined,
  rms: undefined,
  codGGREM: undefined,
  validade: undefined,
  procedencia: "",
  fabricante: "",
};

export function ImportacaoDadosAdicionaisItensForm({
  open,
  onClose,
  item,
}: ImportacaoDadosAdicionaisItensFormProps) {
  const { control, reset, handleSubmit } =
    useForm<ImportacaoDadosAdicionaisItensFormDataSchema>({
      defaultValues: defaultFilters,
      resolver: zodResolver(importacaoDadosAdicionaisItensFormSchema),
    });

  useEffect(() => {
    if (item) {
      reset({
        itemId: Number(item.itemId),
        rms: Number(item.rms),
        codGGREM: Number(item.codGGREM),
        validade: Number(item.validade),
        procedencia: item.procedencia || "",
        fabricante: item.fabricante || "",
      });
    } else {
      reset(defaultFilters);
    }
  }, [item, reset]);

  function handleClose() {
    reset(defaultFilters);
    onClose?.();
  }

  async function handleSave(newItem: ImportacaoDadosAdicionaisItensFormData) {
    try {
      if (item) {
        const payload = {
          itemId: String(item.itemId),
          rms: String(newItem.rms),
          codGGREM: String(newItem.codGGREM),
          validade: String(newItem.validade),
          procedencia: newItem.procedencia,
          fabricante: newItem.fabricante,
          usuario: item.usuario,
        };

        await ImportacaoDadosAdicionaisItensService.updateItem(
          String(item.itemId),
          payload
        );
        toast.success("Item atualizado com sucesso!");
      } else {
        const payload = {
          itemId: String(newItem.itemId),
          rms: String(newItem.rms),
          codGGREM: String(newItem.codGGREM),
          validade: String(newItem.validade),
          procedencia: newItem.procedencia,
          fabricante: newItem.fabricante,
        };

        await ImportacaoDadosAdicionaisItensService.addItem(payload)
          .then((response) => {
            toast.success("Item adicionado com sucesso!");
            handleClose();
            return response;
          })
          .catch((err) => {
            toast.error(err.response.data.error);
            return err;
          });
      }
    } catch (err) {
      console.error("erro handleSave", err.response.data);
      toast.error(err.response.data);
    }
  }

  async function handleDelete() {
    try {
      const response = await ImportacaoDadosAdicionaisItensService.deleteItem(
        String(item?.itemId)
      );
      console.log("response handleDelete:", response);
      toast.success("Item deletado com sucesso!");
    } catch (err) {
      console.error("erro handleDelete", err);
      toast.error(err.response.data);
    }
    handleClose();
  }

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Novo Item"
      open={open}
      onClose={handleClose}
      actions={
        <Stack
          direction="row"
          spacing={1}
          justifyContent="flex-end"
          sx={{ p: 2, pt: 0 }}
        >
          {item && (
            <Box display="inline-flex">
              <Button variant="contained" color="error" onClick={handleDelete}>
                Excluir
              </Button>
            </Box>
          )}

          <Box display="inline-flex">
            <Button
              variant="outlined"
              color="primary"
              onClick={() => handleClose()}
            >
              Fechar
            </Button>
          </Box>

          <Box display="inline-flex">
            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit(handleSave)}
            >
              Salvar
            </Button>
          </Box>
        </Stack>
      }
    >
      <Stack style={{ flexGrow: 1, height: "100%" }} gap="16px">
        <Card>
          <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <InputNumberControl
                control={control}
                label="Item ID:"
                name="itemId"
                disabled={item ? true : false}
                decimalScale={0}
                thousandSeparator={false}
                allowNegative={false}
                max={9999999}
                min={0}
              />
            </Grid>
          </Grid>
        </Card>
        <Card>
          <Grid container columnSpacing={1} flexGrow={1} wrap="wrap">
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <InputNumberControl
                control={control}
                label="RMS:"
                name="rms"
                decimalScale={0}
                thousandSeparator={false}
                allowNegative={false}
                max={9999999999999999}
                min={0}
              />
            </Grid>
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <InputNumberControl
                control={control}
                label="Codigo GGREM:"
                name="codGGREM"
                decimalScale={0}
                thousandSeparator={false}
                allowNegative={false}
                max={9999999999999999999999999}
                min={0}
              />
            </Grid>
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <InputNumberControl
                control={control}
                label="Validade:"
                name="validade"
                decimalScale={0}
                thousandSeparator={false}
                allowNegative={false}
                max={9999999999999999}
                min={0}
              />
            </Grid>
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <InputControl
                control={control}
                label="Procedencia:"
                name="procedencia"
              />
            </Grid>
            <Grid
              size={{
                lg: 4,
                md: 4,
                xs: 12,
              }}
            >
              <InputControl
                control={control}
                label="Fabricante:"
                name="fabricante"
              />
            </Grid>
          </Grid>
        </Card>
      </Stack>
    </Modal>
  );
}
