export interface EmpenhoApiList {
  contratoLicitacaoFormatado: string;
  empenhoDocumento: string;
  clienteCNPJFaturamento: string;
  clienteRazaoSocialFaturamento: string;
  ufFaturamento: string;
  filial: string;
  statusEmpenho: string;
  statusFinanceiro: string;
  empenhoData: Date;
  empenhoDataEmissao: Date | null;
  empenhoDataLimiteEntrega: Date | null;
  emissor: string;
  ordemCompraNumero: string;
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

