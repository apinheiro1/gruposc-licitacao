import {
  Stack,
  Grid2 as Grid,
} from "@mui/material";
import {
  Button,
  Modal,
  InputControl,
} from "gruposc-ui";
import productTableService from "../../services/ProductTableService";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { CancelamentoPedidoForm, cancelamentoPedidoInitialValues } from "../../types/Pedido";
import { useEffect } from "react";

export default function ModalCancelarPedido({ pedido, onClose }: { pedido: number; onClose: (saved: boolean) => void }) {
  const { control, handleSubmit, reset } = useForm<CancelamentoPedidoForm>({
    defaultValues: cancelamentoPedidoInitialValues as any,
  });

  async function saveCancelamento(data: CancelamentoPedidoForm) {
    try {
      let parsedData = { ...data } as any;
      if (!parsedData.pedidoMotivoDescricao) {
        toast.error("Preencha todos os campos");
        return;
      }

      await productTableService.cancelaPedido(pedido, parsedData);
      onClose(true);
    } catch (error) {
      toast.error("Erro ao salvar cancelamento");
    }
  }

  useEffect(() => {
    reset(cancelamentoPedidoInitialValues as any);
  }, [pedido]);

  return (
    <Modal
      open={pedido > 0}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      title={"Pedido X Follow Up | " + pedido}
      actions={
        <Stack
          direction="row"
          spacing={1}
          justifyContent="flex-end"
          sx={{ p: 2, pt: 0 }}
        >
          <Button variant="contained" onClick={handleSubmit(saveCancelamento)}>
            Salvar
          </Button>
          <Button variant="outlined" onClick={() => onClose(false)}>
            Fechar
          </Button>
        </Stack>
      }
    >
      <Stack>
        <Grid container columnSpacing="14px">
          <Grid size={{ lg: 12, md: 12, xs: 12, }}>
            <InputControl
              control={control}
              label="Descrição"
              name="pedidoMotivoDescricao"
            />
          </Grid>
        </Grid>
      </Stack>
    </Modal>
  );
}
