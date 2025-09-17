import { Box, Stack } from "@mui/system";
import Typography from "@mui/material/Typography";
import { Button, Modal, Input } from "gruposc-ui";
import { useForm, Controller } from "react-hook-form";
import { Grid2 as Grid } from "@mui/material";
import { toast } from "react-toastify";
import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import ChecklistService from "../services/ChecklistService";

interface PropostaNewItemFormProps {
  open: boolean;
  item: string | null;
  onSave: (checkListId: string) => void;
  onClose: () => void;
}

export function ContratoGeradorForm({
  open,
  item,
  onSave,
  onClose,
}: PropostaNewItemFormProps) {
  const { handleSubmit, reset, control } = useForm<any>({
    defaultValues: {
      checkListId: 0,
      contratoLicitacao: "",
      dataVigencia: null,
    },
  });

  const { data: checklistDataModal } = useQuery({
    queryKey: ["checklistDataModal", item],
    queryFn: async () => ChecklistService.getPropostabyId(item),
    enabled: !!item,
  });

  const apiData = checklistDataModal
    ? [
      {
        proposta: checklistDataModal.propostaId,
        cliente: checklistDataModal.orgaoRazaoSocial,
        processo: checklistDataModal.processo,
        loja: `${checklistDataModal.estabelecimentoId}`,
        cnpj: checklistDataModal.empresaCnpj,
        totalProdutos: checklistDataModal.listPropostaItem?.length ?? 0,
      },
    ]
    : [];

  // Preenche formulário quando o item ou checklistDataModal mudar
  useEffect(() => {
    if (item && checklistDataModal) {
      reset({
        checkListId: item,
        contratoLicitacao: checklistDataModal.processo || "",
        dataVigencia: null,
      });
    }
  }, [item, checklistDataModal, reset]);

  const handleConfirm = async (formValues: any) => {
    if (!item) return;

    try {
      const response = await ChecklistService.gerarContrato(formValues.contratoLicitacao, formValues.dataVigencia, item
      );

      const propostas = Array.isArray(response) ? response : [response];
      const mensagem =
        `Contrato gerado com Sucesso`;

      toast.success(mensagem);
      onSave(item);
      onClose();

    } catch (err: any) {
      let messages: string[] = [];

      if (err?.response?.data) {
        const data = err.response.data;
        if (typeof data.error === "string") {
          messages = data.error.split("\n").map((m: string) => m.trim());
        } else if (data.message) {
          messages.push(data.message);
        } else {
          messages.push(JSON.stringify(data));
        }
      } else if (err?.message) {
        messages.push(err.message);
      } else {
        messages.push("Erro desconhecido ao gerar contrato.");
      }
      toast.error(() => (
        <Stack>
          {messages.map((msg, idx) => (
            <Typography key={idx} fontSize="0.8rem">
              {msg}
            </Typography>
          ))}
        </Stack>
      ));
    }

  };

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
            <Grid size={{ lg: 12, md: 12, xs: 12 }}>
              <Typography>Proposta: {dados.proposta}</Typography>
              <Typography>Estabelecimento: {dados.loja}</Typography>
              <Typography>Cliente: {dados.cliente}</Typography>
              <Typography>Processo: {dados.processo}</Typography>
              <Typography>Total de Produtos: {dados.totalProdutos}</Typography>
            </Grid>

            <Typography mt={2}>
              Nenhum contrato relacionado com este edital foi ainda gerado. O
              código do edital é sugerido como ID do Contrato.
            </Typography>
          </Grid>
        ))}

        <Box sx={{ width: "100%", borderTop: "1px solid #ddd", pt: 2, mt: 2 }}>
          <Typography fontWeight="bold" mb={2} textAlign="left" sx={{ pl: 1 }}>
            Dados do Contrato
          </Typography>

          <Grid
            container
            spacing={2}
            flexGrow={1}
            wrap="wrap"
            alignItems="center"
            justifyContent="center"
            sx={{
              minHeight: "120px",
            }}
          >
            <Grid
              container
              size={8}
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                justifyContent: "center",
                alignItems: "center",
                gap: 2,
              }}
            >
              {/* Contrato/Licitação */}
              <Grid size={4}>
                <Controller
                  name="contratoLicitacao"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      label="Contrato/Licitação"
                      placeholder="Digite o código do contrato"
                      fullWidth
                    />
                  )}
                />
              </Grid>

              {/* Data de Vigência */}
              <Grid size={4}>
                <Controller
                  name="dataVigencia"
                  control={control}
                  render={({ field }) => (
                    <Input {...field} label="Data de Vigência" type="date" fullWidth />
                  )}
                />
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </Grid>
    );
  }

  return (
    <Modal
      maxWidth="md"
      fullWidth
      title={"Confirme abaixo a geração do Novo Contrato"}
      open={open}
      onClose={onClose}
      actions={
        <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ p: 2, pt: 0 }}>
          <Box display="inline-flex">
            <Button key="cancelar" variant="outlined" onClick={onClose}>
              Cancelar
            </Button>
          </Box>
          <Box display="inline-flex">
            <Button key="salvar" variant="contained" onClick={handleSubmit(handleConfirm)}>
              Gerar Contrato
            </Button>
          </Box>
        </Stack>
      }
    >
      {renderCreateForm()}
    </Modal>
  );
}
