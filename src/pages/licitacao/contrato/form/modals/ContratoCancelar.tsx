import { Grid, Stack } from "@mui/system";
import {
  AsyncAutocompleteControl,
  AutocompleteControl,
  Button,
  DialogConfirm,
  InputControl,
  Modal,
  useDialogConfirm,
} from "gruposc-ui";
import {
  StatusDecisaoApi,
} from "../../types/ContratoTypes";
import { Typography } from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import {
  forwardRef,
  ReactNode,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import { toast } from "react-toastify";
import { useUserManager } from "@gruposc/auth";
import {
  ClienteApiList,
  ContratoClienteIdSchema,
  SelectOptionTypeData,
} from "../ContratoForm.Schema";
import { OptionSchema } from "@/globalTypes/OptionSchema";

export const ContratoAprovarReprovarSchema = z.object({
  motivo: z.string().min(5, "Campo Obrigatório"),
});

export type ContratoAprovarReprovarType = z.infer<
  typeof ContratoAprovarReprovarSchema
>;

export const NewContratoSchema = z.object({
  contratoLicitacaoId: z.string().min(1, "Campo Obrigatório"),
  clienteId: ContratoClienteIdSchema,
  estabelecimentoId: OptionSchema.nullable().refine((value) => value !== null, {
    message: "Campo obrigatório",
  }),
});

export type NewContratoFormData = z.infer<typeof NewContratoSchema>;

interface ContratoCancelarProps {
  onDecisaoTomada: (infos: {
    decisao: StatusDecisaoApi;
    motivo: string;
  }) => Promise<any>;
  cdLista: SelectOptionTypeData[];
  fetchClientes: (query: string, page: number) => Promise<ClienteApiList[]>;
  renderClientOption: (props, option: ClienteApiList) => ReactNode;
  createNewContrato: (data: NewContratoFormData) => Promise<null>;
}

export type ContratoCancelarRef = {
  startFlowCancel: () => void;
};

export const ContratoCancelar = forwardRef<
  ContratoCancelarRef,
  ContratoCancelarProps
>(({ onDecisaoTomada, cdLista, fetchClientes, renderClientOption }, ref) => {
  const { getCurrentUser } = useUserManager();
  const user = getCurrentUser();

  const {
    control: controlCancel,
    reset: resetCancel,
    getValues: getValuesCancel,
    handleSubmit: handleSubmitCancel,
  } = useForm<ContratoAprovarReprovarType>({
    resolver: zodResolver(ContratoAprovarReprovarSchema),
    defaultValues: {
      motivo: "",
    },
  });

  const {
    control: controlNew,
    reset: resetNew,
    getValues: getValuesNew,
    handleSubmit: handleSubmitNew,
    watch: watchNew,
  } = useForm<NewContratoFormData>({
    resolver: zodResolver(NewContratoSchema),
    defaultValues: {
      clienteId: null,
      contratoLicitacaoId: null,
      estabelecimentoId: null,
    },
  });

  const clienteIdHeader: ClienteApiList | null = watchNew("clienteId");

  const [openMotivo, setOpenMotivo] = useState(false);
  const [createNew, setCreateNew] = useState(false);

  useImperativeHandle(ref, () => ({
    startFlowCancel() {
      dialogCancelar?.handleOpen?.();
    },
  }));

  useEffect(() => {
    resetCancel({ motivo: "" });
  }, [open]);

  const dialogCancelar = useDialogConfirm();

  const renderedDialogCancelar = useMemo(() => {
    return (
      <DialogConfirm
        open={dialogCancelar.open}
        title="Atenção!"
        description="Deseja utilizar os mesmos dados para a criação de um novo contrato?	"
        isLoading={dialogCancelar.isLoading}
        buttonCancelText="Não"
        buttonConfirmText="Sim"
        buttonConfirmVariant="contained"
        onCancel={handleCancelOnly}
        onConfirm={handleCancelAndCreateNew}
        maxWidth="xs"
      />
    );
  }, [dialogCancelar]);

  const dialog = useDialogConfirm<{ type: "APROVAR" | "REPROVAR" }>();

  const renderedDialogConfirm = useMemo(() => {
    const description = `Confirma ${
      dialog?.data?.type === "APROVAR" ? "Aprovar" : "Reprovar"
    } o contrato?`;
    return (
      <DialogConfirm
        open={dialog.open}
        title={dialog?.data?.type === "APROVAR" ? "Aprovar" : "Reprovar"}
        description={description}
        isLoading={dialog.isLoading}
        buttonCancelText="Não"
        buttonConfirmText="Sim"
        buttonConfirmVariant="contained"
        onCancel={dialog.handleClose}
        onConfirm={handleOnConfirm}
        maxWidth="xs"
      />
    );
  }, [dialog, handleOnConfirm]);

  function handleCancelOnly() {
    setOpenMotivo(true);
    dialogCancelar.handleClose();
  }

  function handleCancelAndCreateNew() {
    setOpenMotivo(true);
    setCreateNew(true);
    dialogCancelar.handleClose();
  }

  function handleOnConfirm() {
    const { motivo } = getValuesCancel();

    dialog.setIsLoading(true);
    onDecisaoTomada?.({
      decisao: dialog?.data?.type === "APROVAR" ? "Cadastrado" : "NaoAprovado",
      motivo,
    })
      .then(() => {
        dialog.setIsLoading(false);
        dialog.handleClose();
      })
      .catch(() => {
        dialog.setIsLoading(false);
        toast.error(
          `Não foi possível ${
            dialog?.data?.type === "APROVAR" ? "Aprovar" : "Reprovar"
          }!`
        );
      });
  }

  function handleClose() {
    // TODO
  }

  function handleCancelar(data: ContratoAprovarReprovarType) {
    // TODO
  }

  function handleCreateNew(data: NewContratoFormData) {
    // TODO
  }

  function renderModalCancelar() {
    return (
      <Modal
        maxWidth="lg"
        title="Informe o motivo do cancelamento"
        open={openMotivo}
        onClose={handleClose}
        actions={[
          <Button
            variant="outlined"
            onClick={handleSubmitCancel(handleCancelar)}
          >
            Salvar
          </Button>,
          <Button variant="outlined" onClick={handleClose}>
            Fechar
          </Button>,
        ]}
      >
        <Stack gap="14px">
          <InputControl
            control={controlCancel}
            label="Descrição"
            name="motivo"
            multiline
            minRows={5}
          />
        </Stack>
      </Modal>
    );
  }

  function renderModalCriarNovo() {
    return (
      <Modal
        maxWidth="xl"
        title="Criar novo contrato"
        open={openMotivo}
        onClose={handleClose}
        actions={[
          <Button variant="outlined" onClick={handleSubmitNew(handleCreateNew)}>
            Salvar
          </Button>,
          <Button variant="outlined" onClick={handleClose}>
            Fechar
          </Button>,
        ]}
      >
        <Grid
          size={{
            lg: 4,
            md: 4,
            xs: 12,
          }}
        >
          <AutocompleteControl
            control={controlNew}
            label="CD"
            name="estabelecimentoId"
            options={cdLista}
            getOptionLabel={(op) => (op?.label != null ? String(op.label) : "")}
          />
          <InputControl
            control={controlNew}
            label="Contrato/Licitação"
            name="contratoLicitacaoId"
          />

          <AsyncAutocompleteControl<ClienteApiList>
            control={controlNew}
            name="clienteId"
            label="CNPJ"
            fetchOptions={fetchClientes}
            getOptionLabel={(opt) => `${opt.clienteCNPJ}`}
            getOptionKey={(opt) => opt.ufId}
            paginated
            renderOption={renderClientOption}
            helperText={
              clienteIdHeader != null
                ? `${clienteIdHeader?.clienteIdERP ?? ""} - ${
                    clienteIdHeader?.clienteRazaoSocial ?? ""
                  }`
                : null
            }
          />
        </Grid>
      </Modal>
    );
  }

  return (
    <>
      {renderModalCancelar()}
      {renderModalCriarNovo()}
      {renderedDialogConfirm}
      {renderedDialogCancelar}
    </>
  );
});
