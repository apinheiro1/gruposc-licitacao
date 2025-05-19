import { Box, Stack } from "@mui/system";
import {
  AutocompleteControl,
  Button,
  InputControl,
  Modal,
  SelectOptionType,
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import {
  ChecklistItemFormData,
  ChecklistItemSchema,
  defaultChecklistItemFormData,
} from "./ChecklistForm.Schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Grid2 as Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import FabricanteNomesAbreviadosService from "../services/FabricanteNomesAbreviadosService";
import {
  AcaoJudicial,
  Autorizado,
  MeEPP,
  Regime,
} from "../constants/ChecklistConstants";

interface ChecklistItemFormProps {
  open: boolean;
  item: ChecklistItemFormData | null;
  onClose: () => void;
}

const OPTIONS_REGIME = Object.values(Regime);
const OPTIONS_ACAO = Object.values(AcaoJudicial);
const OPTIONS_ME_EPP = Object.values(MeEPP);
const OPTIONS_AUTORIZADO = Object.values(Autorizado);

export function ChecklistItemForm({
  open,
  item,
  onClose,
}: ChecklistItemFormProps) {
  const { data: laboratorios } = useQuery<SelectOptionType[]>({
    queryKey: ["laboratorios"],
    queryFn: () =>
      FabricanteNomesAbreviadosService.list().then((data) =>
        data.map((item) => ({
          label: item.fabricanteNomeAbreviado,
          value: item.fabricanteNomeAbreviado,
        }))
      ),
  });

  const {
    control,
    watch,
    handleSubmit,
    formState: { isSubmitted },
  } = useForm<ChecklistItemFormData>({
    defaultValues: defaultChecklistItemFormData,
    resolver: zodResolver(ChecklistItemSchema),
  });

  function handleClose() {
    onClose?.();
  }

  function handleSave() {}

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
          <InputControl
            control={control}
            label="Valor unitário"
            name="valorUnitario"
            type="number"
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

  function renderEditForm() {
    return (
      <Grid container columnSpacing={2} flexGrow={1} wrap="wrap">
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl control={control} label="Seq." name="sequencia" />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Código"
            name="itemId"
            disabled
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Código SAP"
            name="codigoSap"
            disabled
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl control={control} label="Licit. Lab" name="licitLab" />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Cap"
            name="capAplicado"
            disabled
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label="Ação judicial"
            name="acaoJuridica"
            options={OPTIONS_ACAO}
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Desc. ação judicial"
            name="descontAcaoJurid"
            type="number"
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label="ME EPP"
            name="meEpp"
            options={OPTIONS_ME_EPP}
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Item"
            name="itemNome"
            disabled
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Laboratório"
            name="laboratorio"
            disabled
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Regime"
            name="regime"
            disabled
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Qtd Unitária por caixa"
            name="qtdUNDCXA"
            type="number"
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Qtd Edital"
            name="qtdEdital"
            type="number"
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Preço de fábrica"
            name="valorCompraCx"
            type="number"
            disabled
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Valor unitario desconto"
            name="valorUnitDesc"
            type="number"
            disabled
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Valor total"
            name="valorTotal"
            type="number"
            disabled
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Data solicitação"
            name="dataSolicitacao"
            type="date"
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label="Loja"
            name="estabelecimentoId"
            options={OPTIONS_ME_EPP}
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={control}
            label="Autorizado"
            name="autorizado"
            options={OPTIONS_AUTORIZADO}
          />
        </Grid>
        <Grid
          size={{
            lg: 3,
            md: 3,
            xs: 12,
          }}
        >
          <InputControl
            control={control}
            label="Data retorno laboratório"
            name="dataRetornoLab"
            type="date"
          />
        </Grid>
      </Grid>
    );
  }

  return (
    <Modal
      maxWidth={item != null ? "lg" : "md"}
      fullWidth
      title={item != null ? "Item do checklist" : "Cadastro de novo item"}
      open={open}
      onClose={handleClose}
      actions={
        <Stack
          direction="row"
          spacing={1}
          justifyContent="flex-end"
          sx={{ p: 2, pt: 0 }}
        >
          {item != null && (
            <Box flexGrow={1}>
              <Button key="cancelar" variant="outlined" color="error">
                Excluir
              </Button>
            </Box>
          )}
          <Box display="inline-flex">
            <Button key="cancelar" variant="outlined" onClick={handleClose}>
              Cancelar
            </Button>
          </Box>
          <Box display="inline-flex">
            <Button
              key="salvar"
              variant="contained"
              onClick={() => alert("Salvar clicado")}
            >
              Salvar
            </Button>
          </Box>
        </Stack>
      }
    >
      {item == null && renderCreateForm()}
      {item != null && renderEditForm()}
    </Modal>
  );
}
