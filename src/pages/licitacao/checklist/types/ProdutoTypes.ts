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
  regime: string;
  valorUnitDesc: number;
  meEpp: "s" | "n";
  autorizado: "s" | "n";
  acaoJuridica: "s" | "n";
  itemRegistrado: "s" | "n";
  licitLab: string;
}

export interface ProdutoItemsGetParams {
  item?: string;
  exigeFiltro?: boolean;
  pageNumber?: number;
  pageSize?: number;
}

export interface ItemDetailsGetParams {
  itemId: string;
  ufDestino: string;
}

export interface ProdutoApiListPaginated {
  currentPage: number;
  pageSize: number;
  hasNextPage: boolean;
  data: Produto[];
}

export interface Produto {
  itemId: string;
  itemDescricao: string;
  fabricanteNomeAbreviado: string;
  familiaComercialDescricao: string;
}