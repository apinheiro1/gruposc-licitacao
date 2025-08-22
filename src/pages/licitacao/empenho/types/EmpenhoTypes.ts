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
  dataInicio?: Date | string;
  dataFim?: Date | string;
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
  fabricanteId?: {
    fabricanteId: string;
    fabricanteNome: string;
  };
  itemId?: string;
  representanteId?: {
    representanteId: string;
    representanteNome: string;
  };
  modalidadeId?: string;
  usuarioId?: string;
}

export interface ItemEmpenho {
  TavarItem: boolean;
  Codigo: number;
  Descricao: string;
  Fabricante: string;
  Qtde: string;
  QtdeLiberada: number;
  SaldoEmpenho: number;
  Valor: number;
  ValorTotal: number;
  SaldoContrato: string;
  NFDevolucao: string;
  EnderecoEntrega: string;
  Status: string;
  acoes?: string;
}

export interface EmpenhoQuery {
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  contratoLicitacaoSeq: number;
  empenhoCodigoId: string;
  tipoPedidoId: string;
  clienteIdFaturamento: number;
}

export interface EmpenhoColomnsTable {
  empenhoGradeSeq: string | number;
  ordemCompraNumero: string | number | null;
  ocEmpenhoSeq?: string | number | null;
  contratoLicitacaoSeq: string | number;
  ordemCompraUsuarioId: string | number;
  ordemCompraData: string;
}




