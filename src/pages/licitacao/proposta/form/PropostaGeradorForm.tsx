import { Box, Stack } from "@mui/system";
import Typography from '@mui/material/Typography';
import {
  Button,
  Modal,
} from "gruposc-ui";
import { useForm } from "react-hook-form";
import { Grid2 as Grid } from "@mui/material";
import { toast } from 'react-toastify';
import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import ChecklistService from '../services/PropostaService';


interface PropostaNewItemFormProps {
  open: boolean
  item: string | null;
  onSave: (checkListId: string) => void;
  onClose: () => void;
}

export function PropostaGeradorForm({
  open, item, onSave, onClose
}: PropostaNewItemFormProps) {
  const { handleSubmit, reset } = useForm<any>({
    defaultValues: {
      checkListId: 0
    }
  });

  useEffect(() => {
    if (item) {
      reset({
        checkListId: item ?? 0,

      });
    }
  }, [item, reset]);

  const handleConfirm = (data: string) => {
    if (item) {
      ChecklistService.createProposta(item)
        .then((response) => {
          const propostas = Array.isArray(response) ? response : [response];
          const ids = propostas.map(p => p.propostaId).filter(id => id != null);
          const mensagem =
            ids.length > 1
              ? `Propostas Geradas: ${ids.join(", ")}`
              : `Proposta Gerada: ${ids[0]}`;

          toast.success(mensagem);
          onSave(item);
        })
        .catch(({ response }) => {
          if (response?.data) {
            const { error } = response.data;
            if (typeof error === "string" && error.trim().length > 0) {
              toast.error(error.trim());
            }
          }
        });
    }
  };


  const { data: checklistData, isLoading: loadingChecklist } = useQuery({
    queryKey: ['checklistData', item],
    queryFn: async () => {
      return ChecklistService.getChecklistPropostaConfirmacao(item);
    },
  });

  const apiData = checklistData
    ? (Array.isArray(checklistData) ? checklistData : [checklistData]).map(
      (item, index) => ({
        totalPropostas: index + 1,
        checkList: item.checklistOrigem,
        cliente: item.orgaoRazaoSocial,
        estado: item.orgaoUf,
        loja: `${item.estabelecimentoId}, ${item.empresaUF}, ${item.empresaRazaoSocial}`,
        cnpj: item.empresaCnpj,
        totalProdutos: item.listPropostaItem?.length ?? 0,
      })
    )
    : [];


  function renderCreateForm() {
    return (
      <Grid container spacing={2} flexGrow={1} wrap="wrap">
        {apiData.map((dados, index) => (
          <Grid
            key={index}
            container
            size={{ lg: 12, md: 12, xs: 12 }}
            sx={{ mb: 2, p: 2, border: "1px solid #ddd", borderRadius: 2 }}
          >
            <Grid size={{ lg: 6, md: 6, xs: 12 }}>
              <Typography variant="h6" fontWeight="bold">
                Informações da Proposta {index + 1}
              </Typography>
            </Grid>

            <Grid size={{ lg: 12, md: 12, xs: 12 }}>
              <Typography>Total de Propostas: {dados.totalPropostas}</Typography>
              <Typography>Check List: {dados.checkList}</Typography>
              <Typography>Cliente: {dados.cliente}</Typography>
              <Typography>Estado: {dados.estado}</Typography>
            </Grid>

            <Grid size={{ lg: 12, md: 12, xs: 12 }}>
              <Typography>Loja: {dados.loja}</Typography>
              <Typography>CNPJ: {dados.cnpj}</Typography>
              <Typography>Total de Produtos: {dados.totalProdutos}</Typography>
            </Grid>
          </Grid>
        ))}
      </Grid>
    );
  }

  return (
    <Modal
      maxWidth="md"
      fullWidth
      title={"Confirme abaixo a geração das Novas Propostas"}
      open={open}
      onClose={onClose}
      actions={
        <Stack
          direction="row"
          spacing={1}
          justifyContent="flex-end"
          sx={{ p: 2, pt: 0 }}
        >
          <Box display="inline-flex">
            <Button key="cancelar" variant="outlined" onClick={onClose}>
              Cancelar
            </Button>
          </Box>
          <Box display="inline-flex">
            <Button
              key="salvar"
              variant="contained"
              onClick={handleSubmit(handleConfirm)}
            >
              Gerar Proposta
            </Button>
          </Box>
        </Stack>
      }
    >
      {renderCreateForm()}
    </Modal>
  );
}
