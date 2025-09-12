export type TravarItemPayload = {
  empenhoCodigoId: string;
  contratoLicitacaoId: string;
  contratoLicitacaoSeq: number;
  clienteId: number;
  clienteIdFaturamento: number;
  estabelecimentoId: string;
  tipoPedidoId: string;
  itemId: string;
  tipoEnderecoId: string;
  empenhoGradeSeq: number;
  travar: boolean;
  usuarioId: string;
  empenhoSituacao: string;
};
