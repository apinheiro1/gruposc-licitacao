export interface ProdutoApiList {
  itemId: string;
  itemDescricao: string;
  fabricanteNomeAbreviado: string;
  familiaComercialDescricao: string;
}

export interface ProdutoItemApiDetails {
  capAplicado: boolean;
  codigoSap: string;
  fabricanteId: string;
  fabricanteNomeAbreviado: string;
  itemControlado: boolean;
  itemConv118: boolean;
  itemDescricao: string;
  itemId: string;
  tabelaPrecoVlrTabela: number;
  ufDestino: string;
}

export interface ProdutoItemsGetParams {
  id?: string;
  descricao?: string;
  exigeFiltro?: boolean;
}

export interface ItemDetailsGetParams {
  itemId: string;
  ufDestino: string;
}
