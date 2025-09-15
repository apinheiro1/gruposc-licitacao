import { Stack } from "@mui/system";
import {
  AgColDef,
  Button,
  DialogConfirm,
  InputControl,
  Modal,
  useDialogConfirm,
} from "gruposc-ui";
import {
  ContratoHistoricoApiList,
  StatusDecisaoApi,
} from "../../types/ContratoTypes";
import { Typography } from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { useEffect, useMemo } from "react";
import { toast } from "react-toastify";
import { useUserManager } from "@gruposc/auth";

export const ContratoAprovarReprovarSchema = z.object({
  motivo: z.string().min(5, "Campo Obrigatório"),
});

export type ContratoAprovarReprovarType = z.infer<
  typeof ContratoAprovarReprovarSchema
>;

interface ContratoAprovarReprovarProps {
  open: boolean;
  onClose: () => void;
  onDecisaoTomada: (infos: {
    decisao: StatusDecisaoApi;
    motivo: string;
  }) => Promise<any>;
}

export function ContratoAprovarReprovar({
  open,
  onClose,
  onDecisaoTomada,
}: ContratoAprovarReprovarProps) {
  const { getCurrentUser } = useUserManager();
  const user = getCurrentUser();
  const {
    control,
    watch,
    reset,
    trigger,
    getValues,
    formState: { errors },
    handleSubmit,
  } = useForm<ContratoAprovarReprovarType>({
    resolver: zodResolver(ContratoAprovarReprovarSchema),
    defaultValues: {
      motivo: "",
    },
  });

  useEffect(() => {
    reset({ motivo: "" });
  }, [open]);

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

  function handleOnConfirm() {
    const { motivo } = getValues();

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
    onClose?.();
  }

  function handleAprovar(data: ContratoAprovarReprovarType) {
    dialog.handleOpen({
      type: "APROVAR",
    });
  }

  function handleReprovar(data: ContratoAprovarReprovarType) {
    dialog.handleOpen({
      type: "REPROVAR",
    });
  }

  const columns: AgColDef<ContratoHistoricoApiList>[] = [
    { field: "dataHora", headerName: "Data / Hora" },
    { field: "usuario", headerName: "Usuário" },
    { field: "contratoStatus", headerName: "Status" },
    { field: "registros", headerName: "Registros" },
  ];

  return (
    <Modal
      maxWidth="lg"
      title="Contrato - Aprovar/Reprovar"
      open={open}
      onClose={handleClose}
      actions={[
        <Button variant="outlined" onClick={handleSubmit(handleAprovar)}>
          Aprovar
        </Button>,
        <Button variant="outlined" onClick={handleSubmit(handleReprovar)}>
          Reprovar
        </Button>,
      ]}
    >
      <Stack gap="14px">
        <Stack>
          <Typography fontSize="1rem">
            <strong>{user?.profile?.name ?? ""}</strong>, informe o motivo de
            aprovação ou não aprovação do contrato.
          </Typography>
          <Typography fontSize="1rem">
            Assim que o contrato for aprovado, o mesmo estará liberado para
            utilização.
          </Typography>
        </Stack>
        <InputControl
          control={control}
          label=""
          name="motivo"
          multiline
          minRows={5}
        />
      </Stack>
      {renderedDialogConfirm}
    </Modal>
  );
}
