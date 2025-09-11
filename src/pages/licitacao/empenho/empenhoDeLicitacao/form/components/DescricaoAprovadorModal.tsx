import { Card, Modal } from "gruposc-ui";
import { Stack, Typography } from "@mui/material";

interface EmpenhoDescricaoAprovadorModalProps {
  open: boolean;
  onClose: () => void;
  item: any;
}

export function EmpenhoDescricaoAprovadorModal({ open, onClose, item }: EmpenhoDescricaoAprovadorModalProps) {
  if (!item) return null;

  return (
    <Modal
      maxWidth="md"
      fullWidth
      title="Detalhes descrição do Aprovador"
      open={open}
      onClose={onClose}
    >
      <Card>
        <Stack gap={2} sx={{ p: 2 }}>
          <Typography sx={{ whiteSpace: "pre-line", fontFamily: "monospace" }}>
            {
            `APROVADOR: [${item.usuarioIdAprovacao ?? "—"}]  
            APROVADO EM: [${item.empenhoDataAprovacao ?? "—"}]
            VALOR CONTRATO: [${item.itemValoreNegociado ?? "—"}]
            VALOR EMPENHO: [${item.empenhoItemQtdeValor ?? "—"}]
            ITEM: [${item.itemId ?? "—"}] - ${item.itemDescricao ?? "—"}
            ENTREGA: [${item.enderecoDeEntrega ?? "—"}]
            QTD.: [${item.empenhoItemQtd ?? "—"}]  | `
            }
          </Typography>
        </Stack>
      </Card>
    </Modal>
  );
}