export interface EmpenhoApiList {
  empenhoCodigoId: string;
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  tipoPedidoId: string;
  clienteIdFaturamento: number;
  contratoLicitacaoSeq: number;
  empenhoStatusId: string;
  empenhoData: Date;
  usuarioId: string;
  empenhoDataEmissao: Date | null;
  empenhoDataLimiteEntrega: Date | null;
  empenhoSituacao: string;
  clienteCnpjFaturamento: string;
  clienteRazaoSocialFaturamento: string;
  ufId: string;
  ufFaturamento: string;
}

export interface EmpenhoFilterForm {
  dataInicio?: Date;
  dataFim?: Date;
  contratoLicitacaoId?: string;
  empenhoCodigoId?: string;
  empenhoStatusId?: string;
  empenhoSituacao?: string;
  estabelecimentoId?: string;
  ufsFaturamento?: string;
  ordemCompraNumero?: string;
  clienteIdsERP?: string;
  clienteRazaoSocial?: string;
  clienteCNPJ?: string;
  fabricanteId?: string;
  itemId?: string;
  representanteId?: string;
  modalidadeId?: string;
  usuarioId?: string;
}

