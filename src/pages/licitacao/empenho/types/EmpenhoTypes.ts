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
  clienteId?: number;
  estabelecimentoId?: string;
  tipoPedidoId?: string;
  usuarioId?: string;

  empenhoStatusIds?: string[];
  empenhoSituacoes?: string[];
  empenhoSituacao?: string[];

  clienteRazaoSocial?: string;
  clienteCNPJ?: string;
  ordemCompraNumero?: string;

  fabricanteIds?: string[];
  itemIds?: string[];
  clienteIdsERP?: string[];
  representanteIds?: string[];
  modalidadeIds?: string[];
  ufsFaturamento?: string[];
}
