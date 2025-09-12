import { Box, Stack, TextField, Typography } from '@mui/material'
import { Button, Modal } from 'gruposc-ui'
import { useState } from 'react'
import { toast } from 'react-toastify'
import EmpenhosService from '../../../services/EmpenhosService'
import { EmpenhoItemIndividual } from '../../../types/EmpenhoTypes'

interface AprovadorEmpenhoProps {
  open: boolean;
  onClose: () => void;
  dataEmpenhoList: any;
  itensEmpenhoAprovar: any;
  itemIndividual: EmpenhoItemIndividual;
}

export function AprovadorEmpenho({ open, onClose, dataEmpenhoList, itensEmpenhoAprovar, itemIndividual }: AprovadorEmpenhoProps) {
  const [motivo, setMotivo] = useState("");

 async function handleSave() {
    try {
      let itens: any[] = [];

      if (itemIndividual) {
        itens = [itemIndividual];
      } else if (itensEmpenhoAprovar?.length > 0) {
        itens = itensEmpenhoAprovar;
      } else {
        itens = [dataEmpenhoList];
      }

      const payload = {
        empenhoGradeItens: itens.map((item: any) => ({
          contratoLicitacaoId: item.contratoLicitacaoId ?? dataEmpenhoList?.contratoLicitacaoId,
          clienteId: item.clienteId ?? dataEmpenhoList?.clienteId,
          estabelecimentoId: item.estabelecimentoId ?? dataEmpenhoList?.estabelecimentoId,
          contratoLicitacaoSeq: item.contratoLicitacaoSeq ?? dataEmpenhoList?.contratoLicitacaoSeq,
          empenhoCodigoId: item.empenhoCodigoId ?? dataEmpenhoList?.empenhoCodigoId,
          tipoPedidoId: item.tipoPedidoId ?? dataEmpenhoList?.tipoPedidoId,
          clienteIdFaturamento: item.clienteIdFaturamento ?? dataEmpenhoList?.clienteIdFaturamento,
          empenhoGradeSeq: item.empenhoGradeSeq ?? dataEmpenhoList?.empenhoGradeSeq ?? 0,
          itemId: item.itemId ?? dataEmpenhoList?.itemId,
          tipoEnderecoId: item.tipoEnderecoId ?? dataEmpenhoList?.tipoEnderecoId,
          itemValorNegociado: item.itemValorNegociado ?? dataEmpenhoList?.itemValorNegociado,
          empenhoItemQtdeValor: item.empenhoItemQtdeValor ?? dataEmpenhoList?.empenhoItemQtdeValor,
          empenhoItemValidado: item.empenhoItemValidado ?? dataEmpenhoList?.empenhoItemValidado,
        })),
        empenhoMotivoAprovacao: motivo,
      };

      const response = await EmpenhosService.aprovadorEmpenho(payload);

      if (response) {
        onClose();
        toast.warn('Grade aprovada com sucesso!')
        return
      }

      return response;
    } catch (error) {
      console.error("Erro ao aprovar item:", error);
    }
  }

  return (
    <Modal
      maxWidth="xl"
      fullWidth
      fullHeight
      title="Item divergente X Motivo aprovação"
      open={open}
      onClose={onClose}
      actions={
        <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ p: 2, pt: 0 }}>
          <Box display="inline-flex">
            <Button variant="outlined" onClick={onClose}>
              Cancelar
            </Button>
          </Box>
          <Box display="inline-flex">
            <Button variant="contained" onClick={handleSave}>
              Salvar
            </Button>
          </Box>
        </Stack>
      }
    >
      <Stack spacing={2}>
        <Typography fontWeight="bold">
          Contrato: {dataEmpenhoList?.contratoLicitacaoId} - Empenho: {dataEmpenhoList?.empenhoCodigoId}
        </Typography>

        <TextField
          label="Descrição:"
          value={motivo}
          onChange={(e) => setMotivo(e.target.value)}
          multiline
          rows={15}
          fullWidth
        />
      </Stack>
    </Modal>
  );
}

