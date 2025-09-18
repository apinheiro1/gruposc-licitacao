export interface FabricanteApiList {
  fabricanteId: string;
  laboratorio: string;
  fabricanteNome: string;
  fabricanteNomeAbreviado: string;
}

export interface FabricanteApiListFromPropostaItemPaginated {
  currentPage: number;
  pageSize: number;
  hasNextPage: boolean;
  data: Fabricante[];
}

export interface Fabricante
{
  descricao: string;
}