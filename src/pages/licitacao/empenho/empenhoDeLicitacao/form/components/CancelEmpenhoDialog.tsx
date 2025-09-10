import { useState } from "react";
import { Stack, TextField, Typography } from "@mui/material";
import { Modal, Button } from "gruposc-ui";
import { toast } from "react-toastify";
import EmpenhosService from "../../../services/EmpenhosService";
import { RouterLink } from "@/components";

interface CancelEmpenhoDialogProps {
  open: boolean;
  onClose: () => void;
  dataEmpenhoList: any;
  backHref?: string; 
}

export function CancelEmpenhoDialog({
  open,
  onClose,
  dataEmpenhoList,
  backHref = "/empenho",
}: CancelEmpenhoDialogProps) {
  const [motivo, setMotivo] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleConfirm() {
    if (!motivo.trim()) {
      toast.error("Informe a observação do cancelamento.");
      return;
    }

    try {
      setLoading(true);
      await EmpenhosService.cancelar({
        contratoLicitacaoId: dataEmpenhoList.contratoLicitacaoId,
        clienteId: dataEmpenhoList.clienteId,
        estabelecimentoId: dataEmpenhoList.estabelecimentoId,
        contratoLicitacaoSeq: dataEmpenhoList.contratoLicitacaoSeq,
        empenhoCodigoId: dataEmpenhoList.empenhoCodigoId,
        tipoPedidoId: dataEmpenhoList.tipoPedidoId,
        clienteIdFaturamento: dataEmpenhoList.clienteIdFaturamento,
        empenhoData: new Date().toISOString(),
        empenhoDataEmissao: new Date().toISOString(),
        usuarioId: dataEmpenhoList.emissor,
        motivoCancelamento: motivo,
      });

      toast.success("Empenho cancelado com sucesso!");
      setMotivo("");
      onClose();
    } catch (err) {
      console.error("Erro ao cancelar empenho:", err);
      toast.error("Erro ao cancelar empenho");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Confirmar cancelamento"
      maxWidth="sm"
      fullWidth
      actions={
        <Stack direction="row" spacing={1} justifyContent="center" sx={{p:2, pt:0}}>
          <Button variant="outlined" onClick={onClose}>
            Não
          </Button>

          <Button
            component={RouterLink}
            href={backHref}
            variant="contained"
            onClick={handleConfirm}
            disabled={loading}
          >
            {loading ? "Cancelando..." : "Sim"}
          </Button>
        </Stack>
      }
    >
      <Stack spacing={2} sx={{ mt: 2 }}>
        <Typography>
          Deseja realmente cancelar este empenho? Informe o motivo abaixo.
        </Typography>
        <TextField
          label="Observação do cancelamento"
          value={motivo}
          onChange={(e) => setMotivo(e.target.value)}
          multiline
          rows={3}
          fullWidth
          required
        />
      </Stack>
    </Modal>
  );
}
