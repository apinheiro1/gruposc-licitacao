export interface FabricanteApiList {
  fabricanteId: string;
  fabricanteNome: string;
  fabricanteNomeAbreviado: string;
  codSAPFornec: string
}

export interface FabricanteGetParams {
  nome?: string;
  pageNumber?: number;
  pageSize?: number;
}