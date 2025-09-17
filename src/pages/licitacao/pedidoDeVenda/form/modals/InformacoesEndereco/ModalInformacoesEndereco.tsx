import { CircularProgress, Divider, Stack, Typography } from "@mui/material";
import { Modal } from "gruposc-ui";
import { useEffect, useState } from "react";

interface Endereco {
  endereco: string;
  cep: string;
  bairro: string;
  cidadeUf: string;
  dadosContato: {
    nome: string;
    email: string;
    ramal: string;
    telefone: string;
    celular: string;
    observacoes: string;
  }
}

interface ModalInformacoesEnderecoProps {
  open: boolean;
  onClose: () => void;
  tpEndereco: {
    label: string;
    value: string;
  };
}

export default function ModalInformacoesEndereco({ open, onClose, tpEndereco }: ModalInformacoesEnderecoProps) {
  const [loading, setLoading] = useState(false);
  const [endereco, setEndereco] = useState<Endereco | null>(null);

  useEffect(() => {
    if (tpEndereco.value && open) {
      setLoading(true);
      setTimeout(() => {
        console.log("entrou");

        setEndereco({
          endereco: "COORD DE ASSIST FARM SES SP",
          cep: "000279134",
          bairro: "193470",
          cidadeUf: "0 - CONDIÇÃO ESPECIAL",
          dadosContato: {
            nome: "Teste",
            email: "teste@teste.com",
            ramal: "1234",
            telefone: "1234567890",
            celular: "1234567890",
            observacoes: "observacoes",
          },
        });
        setLoading(false);
      }, 1000);
    } else {
      setEndereco(null);
    }
  }, [open, tpEndereco.value]);

  function renderContent(){
    if (loading) {
      return (
        <Stack alignItems="center" py={4}>
          <CircularProgress />
        </Stack>
      );
    }

    if (!endereco) {
      return (
        <Stack alignItems="center" py={4}>
          <Typography>Nenhuma informação encontrada.</Typography>
        </Stack>
      );
    }

    return (
      <Stack spacing={1} p={2}>
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Tipo de endereço</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {tpEndereco.label}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Endereço</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {endereco.endereco}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>CEP</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {endereco.cep}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Bairro</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {endereco.bairro}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Cidade/UF</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {endereco.cidadeUf}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Typography width={'40%'} pb={1} fontWeight={700}>Dados de contato</Typography>
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Nome</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {endereco.dadosContato.nome}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>E-mail</Typography>
          <Typography fontWeight={500} flexGrow={1} textAlign="left">
            {endereco.dadosContato.email}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Ramal</Typography>
          <Typography fontWeight={700} flexGrow={1} textAlign="left">
            {endereco.dadosContato.ramal}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Telefone</Typography>
          <Typography fontWeight={700} flexGrow={1} textAlign="left">
            {endereco.dadosContato.telefone}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Celular</Typography>
          <Typography fontWeight={700} flexGrow={1} textAlign="left">
            {endereco.dadosContato.celular}
          </Typography>
        </Stack>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        <Stack direction="row" justifyContent="space-between">
          <Typography width={'40%'}>Observações</Typography>
          <Typography fontWeight={700} flexGrow={1} textAlign="left">
            {endereco.dadosContato.observacoes}
          </Typography>
        </Stack>
      </Stack>
    );
  }

  return (
    <Modal open={open} onClose={onClose} maxWidth="md" fullWidth>
      <Stack spacing={2}>
        <Typography p={1} variant="h5" fontWeight={700}>
          Endereço do cliente
        </Typography>
        <Divider sx={{ borderColor: "#c6c6c6", paddingBottom: 1 }} />
        {renderContent()}
      </Stack>
    </Modal>
  );
}