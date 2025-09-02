export interface FabricanteApiList {
  fabricanteId: string;
  fabricanteNome: string;
}

export interface FabricanteNomesQuimicosApiList {
  familiaMaterialId: string;
  familiaMaterialDescricao: string;
}

export interface FabricanteNomesComerciaisApiList {
  familiaMaterialId: string;
  familiaMaterialDescricao: string;
}

export interface FabricanteItemApiList {
  itemId: number;
  itemDescricao: string;
  unidadeMedidaSigla: string;
  familiaComercialId: number;
  familiaComercialDescricao: string;
  familiaMaterialId: number;
  familiaMaterialDescricao: string;
  grupoEstoqueId: number;
  grupoEstoqueDescricao: string;
  fabricanteId: number;
  fabricanteNome: string;
  fabricanteNomeAbreviado: string;
  classificacaoFiscalId: number;
  classificacaoFiscalDescricao: string;
  itemPesoLiquido: number;
  itemRefrigerado: boolean;
  itemControlado: boolean;
}

export interface FabricanteItemParams {
  clienteId?: string | number | null;
  fabricanteId?: string | number | null;
  familiaMaterialId?: string | number | null;
  itemId?: string | number | null;
  pageNumber?: number;
  pageSize?: number;
}