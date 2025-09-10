export type Empenho = {
  itemId?: string
  tipoEnderecoId?: string
  contratoLicitacaoId: string
  clienteId: number
  estabelecimentoId: string
  contratoLicitacaoSeq: number
  empenhoCodigoId: string
  tipoPedidoId: string
  clienteIdFaturamento: number
  empenhoStatusId: string
  empenhoData: string
  empenhoObservacao: string
  usuarioId: string
  empenhoDataEmissao: string
  usuarioIdAlteracao?: string
  empenhoDataAlteracao?: string
  usuarioIdCancelamento?: string
  empenhoMotivoCancelamento?: string
  empenhoDataCancelamento?: string
  empenhoDataLimiteEntrega: string
  empenhoDataEncerramento?: string
  empenhoOCGerada: boolean
  empenhoOCUsuarioId?: string
  empenhoOCDataEmissao?: string
  empenhoOCNumero?: string
  clienteCNPJFaturamento: string
}
