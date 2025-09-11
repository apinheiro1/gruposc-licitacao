import { Box, Stack, TextField, Typography } from '@mui/material'
import { Button, Modal } from 'gruposc-ui'
import { useState } from 'react'
import EmpenhosService from '../../../services/EmpenhosService'

interface AprovadorEmpenhoProps {
  open: boolean;
  onClose: () => void;
  dataEmpenhoList: any;
  itensEmpenhoAprovar: any;
}

export function AprovadorEmpenho({ open, onClose, dataEmpenhoList, itensEmpenhoAprovar }: AprovadorEmpenhoProps) {
  const [motivo, setMotivo] = useState("");

  async function handleSave() {
    try {
      const itens = (itensEmpenhoAprovar?.length > 0
        ? itensEmpenhoAprovar
        : [dataEmpenhoList]);

      const payload = {
        empenhoGradeItens: itens.map((item: any) => ({
          contratoLicitacaoId: itensEmpenhoAprovar.contratoLicitacaoId,
          clienteId: itensEmpenhoAprovar.clienteId,
          estabelecimentoId: itensEmpenhoAprovar.estabelecimentoId,
          contratoLicitacaoSeq: item.contratoLicitacaoSeq,
          empenhoCodigoId: itensEmpenhoAprovar.empenhoCodigoId,
          tipoPedidoId: itensEmpenhoAprovar.tipoPedidoId,
          clienteIdFaturamento: itensEmpenhoAprovar.clienteIdFaturamento,
          itemId: item.itemId,
          tipoEnderecoId: item.tipoEnderecoId,
          empenhoGradeSeq: item.empenhoGradeSeq,
          clienteEnderecoSeq: item.clienteEnderecoSeq,
          empenhoItemQtd: item.empenhoItemQtd,
          empenhoItemQtdeValor: item.empenhoItemQtdeValor,
          empenhoStatusId: item.empenhoStatusId,
          usuarioIdAprovacao: itensEmpenhoAprovar.usuarioId,
          empenhoMotivoAprovacao: motivo,
          empenhoDataAprovacao: new Date().toISOString(),
          empenhoItemValidado: item.empenhoItemValidado,
          ordemCompraNumero: item.ordemCompraNumero,
          ordemCompraData: item.ordemCompraData,
          ordemCompraUsuarioId: item.ordemCompraUsuarioId,
          ordemCompraGerada: item.ordemCompraGerada,
          empenhoSituacao: item.empenhoSituacao,
          aproFinUsuarioIdAprovacao: item.aproFinUsuarioIdAprovacao,
          aproFinMotivoAprovacao: item.aproFinMotivoAprovacao,
          aproFinDataAprovacao: item.aproFinDataAprovacao,
          empenhoItemTravado: item.empenhoItemTravado,
          nfDevolucao: item.nfDevolucao,
          precoCompra: item.precoCompra,
          descontoCap: item.descontoCap,
          itemValorNegociado: item.itemValorNegociado,
        })),
        empenhoMotivoAprovacao: motivo,
      };

      const response = await EmpenhosService.aprovadorEmpenho(payload);
      console.log("response AprovadorEmpenho handleSave:", response);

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

