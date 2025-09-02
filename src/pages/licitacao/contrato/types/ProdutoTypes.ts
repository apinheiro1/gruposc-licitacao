export interface ProdutoApiList {
  itemId: string;
  itemDescricao: string;
  fabricanteNome: string;
}

export interface ProdutoApiListParams {
  item: string;
  pageSize: number;
  pageNumber: number;
}

export interface ItemApiParams {
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  itemId: string;
  contratoLicitacaoSeq: number;
  fabricanteId: string;
  itemQuantidade: number;
  itemValorNegociado: number;
  itemPrecoFabrica: number;
  itemValorDesconto: number;
  itemQuantidadeFaturada?: number;
  itemSaldoContrato?: number;
  itemValorDescontoCAP?: number;
  precoCompra?: number;
  licitLab?: string;
  statusLab?: string;
  sequencEdital?: string;
}
export interface ItemApiList {
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  itemId: string;
  contratoLicitacaoSeq: number;
  fabricanteId: string;
  itemQuantidade: number;
  itemValorNegociado: number;
  itemPrecoFabrica: number;
  itemValorDesconto: number;
  itemQuantidadeFaturada?: number;
  itemSaldoContrato?: number;
  itemValorDescontoCAP?: number;
  precoCompra?: number;
  licitLab?: string;
  statusLab?: string;
  sequencEdital?: string;
}
