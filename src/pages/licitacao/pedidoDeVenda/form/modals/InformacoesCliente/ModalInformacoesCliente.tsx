import { useEffect, useState } from "react";
import { Card, Stack, Typography, Box, CircularProgress } from "@mui/material";
import { Modal } from "gruposc-ui";
import Divider from "@mui/material/Divider";
interface Cliente {
  cnpj: string;
  razaoSocial: string;
  codigoERP: string;
  codigoID: string;
  condicaoPagamento: string;
  limiteCredito?: string;
  creditoDisponivel?: string;
  status: string;
}

interface ModalInformacoesClienteProps {
  open: boolean;
  onClose: () => void;
  clientId: number;
}

export default function ModalInformacoesCliente({
  open,
  onClose,
  clientId,
}: ModalInformacoesClienteProps) {
  const [cliente, setCliente] = useState<Cliente | null>(null);
  const [loading, setLoading] = useState(false);

  console.log(clientId);

  useEffect(() => {
    if (clientId && open) {
      setLoading(true);
      setTimeout(() => {
        console.log("entrou");

        setCliente({
          cnpj: "46374500026231",
          razaoSocial: "COORD DE ASSIST FARM SES SP",
          codigoERP: "000279134",
          codigoID: "193470",
          condicaoPagamento: "0 - CONDIÇÃO ESPECIAL",
          limiteCredito: "",
          creditoDisponivel: "",
          status: "PENDENTE",
        });
        setLoading(false);
      }, 1000);
    } else {
      setCliente(null);
    }
  }, [open, clientId]);

  function renderContent() {
    if (loading) {
      return (
        <Stack alignItems="center" py={4}>
          <CircularProgress />
        </Stack>
      );
    }

    if (!cliente) {
      return (
        <Stack alignItems="center" py={4}>
          <Typography>Nenhuma informação encontrada.</Typography>
        </Stack>
      );
    }

    return (
      <Stack spacing={1} p={2}>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>CNPJ</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {cliente.cnpj}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Razão Social</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {cliente.razaoSocial}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Código ERP</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {cliente.codigoERP}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Código ID</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {cliente.codigoID}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Condição de Pagamento</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {cliente.condicaoPagamento}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Limite de Crédito</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {cliente.limiteCredito ?? "-"}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Crédito Disponível</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {cliente.creditoDisponivel ?? "-"}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Cliente Status</Typography>
          <Typography fontWeight={700} flexGrow={1} textAlign="left">
            {cliente.status}
          </Typography>
        </Stack>
      </Stack>
    );
  }

  return (
    <Modal open={open} onClose={onClose} maxWidth="md" fullWidth>
      <Stack spacing={2}>
        <Typography p={1} variant="h5" fontWeight={700}>
          Informações do Cliente
        </Typography>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        {renderContent()}
      </Stack>
    </Modal>
  );
}
