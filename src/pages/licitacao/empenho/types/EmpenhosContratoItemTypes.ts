export interface EmpenhosContratoItemApiList {
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  itemId: string;
  fabricanteId: string;
  itemQuantidade: number;
  itemValorNegociado: number;
  itemPrecoFabrica: number;
  itemValorDesconto: number;
  itemValorDescontoCAP: number;
  contratoLicitacaoSeq: number;
  licitLab: string | null;
  statusLab: string | null;
  sequencEdital: string | null;
  itemDescricao: string;
  itemRefrigerado: boolean;
  itemControlado: boolean;
  fabricanteNome: string;
  vinculado: boolean;
  gravado: boolean;
  itemSaldoContrato: number;
  itemQuantidadeFaturada: number;
  itemQuantidadeVinculada: number;
  precoCompra: number;
  notaFiscalDevolucao?: string;
  previsaoEntrega?: string;
  actions?: string
  enderecoEntrega?: EnderecoEntrega[];
}

export interface DataEmpenhoList {
  filial: string;
  empenhoDocumento: string;
  clienteRazaoSocialFaturamento: string;
  clienteCNPJFaturamento: string;
  ufFaturamento: string | null;
  empenhoData: string;
  empenhoDataEmissao: string;
  ordemCompraNumero: string | null;
  empenhoDataLimiteEntrega: string;
  contratoLicitacaoFormatado: string;
  statusEmpenho: string;
  statusFinanceiro: string;
  emissor: string;
  empenhoCodigoId: string;
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  tipoPedidoId: string;
  clienteIdFaturamento: number;
  contratoLicitacaoSeq: number;
  usuarioId?: string;
  contratoDataAlteracao?: string;
  contratoStatusId?: string;
}


export interface EnderecoEntrega {
  estabelecimentoId: string;
  descricao: string;
}

export interface ItemEntrega {
  itemId: string;
  itemDescricao: string;
  fabricanteNome: string;
  itemQuantidade: number;
  itemValorNegociado: number;
  enderecoDeEntrega: EnderecoEntrega[];
}

export interface FiltersEmpenhoContratoItem {
  itemCodigo: string;
  itemDescricao: string;
}

export interface EnderecoEntrega {
  estabelecimentoId: string;
  descricao: string;
  tipoEnderecoId?: string | number | null;
  clienteEnderecoSeq?: number | string | null;
}
