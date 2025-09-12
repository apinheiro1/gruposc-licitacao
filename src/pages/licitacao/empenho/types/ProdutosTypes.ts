export interface ProdutosApiList {
  itemId: string
  codigoSap: string
  itemDescricao: string
  descricao: string
}

export interface ProdutosApiListGetParams {
  produto: string;
  pageNumber?: number;
  pageSize?: number;
}