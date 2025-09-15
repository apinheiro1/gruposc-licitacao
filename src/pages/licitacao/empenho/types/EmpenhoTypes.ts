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
  empenhoGradeSeq: string;
  ordemCompraNumero: string;
  contratoLicitacaoSeq: string;
  ordemCompraUsuarioId: string | null;
  ordemCompraData: string | null;
  empenhoItemQtd: string;
  itemId: string;
  itemDescricao: string;
  fabricanteNome: string;
  quantidadeLiberada: string;
  itemSaldoEmpenho: string;
  empenhoItemSaldo: string;
  empenhoItemQtdeValor: string;
  itemSaldoContrato: string;
  nfDevolucao: string;
  enderecoDeEntrega: string;
  empenhoSituacao: string;
  codigoSap: string;
  clienteEnderecoSeq: string;
  empenhoItemValidado: "True" | "False";
  empenhoItemTravado?: "True" | "False";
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

export interface ContratoLicitacaoFaturamento {
  clienteIdFaturamento: number;
  clienteCNPJ: string;
  clienteRazaoSocial: string;
  descricao: string;
  id: string;
}

export interface EmpenhoItemIndividual {
  empenhoGradeSeq: string;
  ordemCompraNumero: string;
  contratoLicitacaoSeq: string;
  ordemCompraUsuarioId: string | null;
  ordemCompraData: string | null;
  empenhoItemQtd: string;
  itemId: string;
  itemDescricao: string;
  fabricanteNome: string;
  quantidadeLiberada: string;
  itemSaldoEmpenho: string;
  empenhoItemSaldo: string;
  empenhoItemQtdeValor: number;
  itemSaldoContrato: string;
  nfDevolucao: string;
  enderecoDeEntrega: string | null;
  empenhoSituacao: string;
  codigoSap: string;
  clienteEnderecoSeq: string;
  empenhoItemValidado: boolean;
  empenhoItemTravado: boolean;
  ordemCompraGerada: boolean;
  tipoEnderecoId: string;
  contratoLicitacaoFaturamento: ContratoLicitacaoFaturamento[];
  usuarioIdAprovacao: string;
  empenhoDataAprovacao: string;
  itemValorNegociado: number;
  clienteIdFaturamento: number;
  empenhoMotivoAprovacao: string;
  isValueInvalid: boolean;
  imagemAprovar: boolean;
}

export interface EmpenhoGradeItemAprovadorEmpenho {
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  contratoLicitacaoSeq: number;
  empenhoCodigoId: string;
  tipoPedidoId: string;
  clienteIdFaturamento: number;
  empenhoGradeSeq: number;
  itemId: string;
  tipoEnderecoId: string;
  itemValorNegociado: number;
  empenhoItemQtdeValor: number;
  empenhoItemValidado: boolean;
}

export interface EmpenhoRequestAprovadorEmpenho {
  empenhoGradeItens: EmpenhoGradeItemAprovadorEmpenho[];
  empenhoMotivoAprovacao: string;
}




