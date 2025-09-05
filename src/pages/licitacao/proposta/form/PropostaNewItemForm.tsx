import { Box, Stack } from "@mui/system";
import {
  AutocompleteControl,
  Button,
  InputControl,
  InputMoneyControl,
  Modal,
  SelectOptionType,
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import {
  ChecklistItemFormData,
  ChecklistNewItemFormData, ChecklistNewItemSchema
} from "./PropostaForm.Schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Grid2 as Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import FabricanteNomesAbreviadosService from "../services/FabricanteNomesAbreviadosService";
import {
  AcaoJudicial,
  Autorizado,
  MeEPP,
  Regime,
} from "../constants/PropostaConstants";
import { number } from "zod";

interface ChecklistNewItemFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (newItem: ChecklistItemFormData) => void;
}

const OPTIONS_REGIME = Object.values(Regime);
const OPTIONS_ACAO = Object.values(AcaoJudicial);
const OPTIONS_ME_EPP = Object.values(MeEPP);
const OPTIONS_AUTORIZADO = Object.values(Autorizado);

export function ChecklistNewItemForm({
  open,
  onClose,
  onSave,
}: ChecklistNewItemFormProps) {
  const { data: laboratorios } = useQuery<SelectOptionType[]>({
    queryKey: ["laboratorios"],
    queryFn: () =>
      FabricanteNomesAbreviadosService.list().then((data) =>
        data.map((item) => ({
          label: item.fabricanteNomeAbreviado,
          value: item.fabricanteId,
        }))
      ),
  });

  const {
    control,
    watch,
    handleSubmit,
    formState: { isSubmitted },
    reset
  } = useForm<ChecklistNewItemFormData>({
    resolver: zodResolver(ChecklistNewItemSchema),
  });

  function handleClose() {
    onClose?.();
    reset();
  }

  function handleSave(newItem: ChecklistNewItemFormData) {
    onSave({
      //...newItem,
      // regime: String(newItem.regime.value),
      // laboratorio: String(newItem.laboratorio.label),
      // fabricanteId: String(newItem.laboratorio.value),
      // capAplicado: false,
      // codigoSap: "",
      //valorCompraCx: Number(newItem.valorUnitario),
      // valorUnitDesc: Number(newItem.valorUnitario),
      // valorUnitario: Number(newItem.valorUnitario),
      // valorTotal: 0,
    });

    handleClose();
  }

  function renderCreateForm() {
    return (
      <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
        <Grid
          size={{
            lg: 6,
            md: 6,
            xs: 12,
          }}
        >
          <InputControl control={control} label="Descrição" name="itemNome" />
        </Grid>
        <Grid
          size={{
            lg: 6,
            md: 6,
            xs: 12,
          }}
        >
          <InputMoneyControl
            control={control}
            label="Valor unitário"
            name="valorUnitario"
            min={0}
            max={999999999999999999}
          />
        </Grid>
        <Grid
          size={{
            lg: 6,
            md: 6,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label="Laboratório"
            name="laboratorio"
            options={laboratorios}
          />
        </Grid>
        <Grid
          size={{
            lg: 6,
            md: 6,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label="Regime"
            name="regime"
            options={OPTIONS_REGIME}
          />
        </Grid>
      </Grid>
    );
  }

  return (
    <Modal
      maxWidth="md"
      fullWidth
      title={"Cadastro de novo item"}
      open={open}
      onClose={handleClose}
      actions={
        <Stack
          direction="row"
          spacing={1}
          justifyContent="flex-end"
          sx={{ p: 2, pt: 0 }}
        >
          <Box display="inline-flex">
            <Button key="cancelar" variant="outlined" onClick={handleClose}>
              Cancelar
            </Button>
          </Box>
          <Box display="inline-flex">
            <Button
              key="salvar"
              variant="contained"
              onClick={handleSubmit(handleSave)}
            >
              Salvar
            </Button>
          </Box>
        </Stack>
      }
    >
      {renderCreateForm()}
    </Modal>
  );
}
