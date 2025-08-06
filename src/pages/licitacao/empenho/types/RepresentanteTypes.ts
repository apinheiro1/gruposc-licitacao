export interface RepresentanteApiList {
  representanteId: string;
  representanteNome: string;
  representanteNomeAbreviado: string;
  representanteAtivo: boolean
}

export interface RepresentanteGetParams {
  nome?: string;
  pageNumber?: number;
  pageSize?: number;
}