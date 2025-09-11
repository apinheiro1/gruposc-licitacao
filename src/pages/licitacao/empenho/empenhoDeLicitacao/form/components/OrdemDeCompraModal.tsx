import { Card, Modal } from "gruposc-ui";
import { Stack, Typography } from "@mui/material";

interface EmpenhoOcModalProps {
  open: boolean;
  onClose: () => void;
  item: any;
}

export function EmpenhoOcModal({ open, onClose, item }: EmpenhoOcModalProps) {
  if (!item) return null;
  return (
    <Modal
      maxWidth="md"
      fullWidth
      title={`CT: [${item.contratoLicitacaoId}] EP: [${item.empenhoCodigoId}] LOJA: [${item.estabelecimentoId}] CLIENTE: [${item.contratoLicitacaoFaturamento?.[0]?.clienteRazaoSocial}]`}
      open={open}
      onClose={onClose}
    >
      <Card>
        <Stack gap={2} sx={{ p: 2 }}>
          <Typography sx={{ whiteSpace: "pre-line", fontFamily: "monospace" }}>
            {
            `OC Nº: [${item.ordemCompraNumero ?? "—"}]  EMISSOR: [${item.usuarioIdAprovacao ?? "—"}]  EM: [${item.empenhoDataAprovacao ?? "—"}]

            ENDEREÇO: [${item.enderecoDeEntrega ?? "—"}]
            QTD.: [${item.empenhoItemQtd ?? "—"}]  |  ITEM: [${item.itemId ?? "—"}] - ${item.itemDescricao ?? "—"}`
            }
          </Typography>
        </Stack>
      </Card>
    </Modal>
  );
}