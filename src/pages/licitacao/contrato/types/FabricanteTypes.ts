export interface FabricanteApiList {
  fabricanteId: string;
  fabricanteNome: string;
}

export interface SubStatusApiList {
  contratoSubStatusId: string;
  contratoSubStatusDescricao: string;
}

export interface FabricanteNomesQuimicosParams {
  fabricanteId?: string | number | null;
  descricao?: string | null;
  pageNumber?: number;
  pageSize?: number;
}

export interface FabricanteNomesQuimicosApiList {
  familiaMaterialId: string;
  familiaMaterialDescricao: string;
}

export interface FabricanteNomesComerciaisParams {
  fabricanteId?: string | number | null;
  familiaMaterialId?: string | number | null;
  descricao?: string | null;
  pageNumber?: number;
  pageSize?: number;
};
export interface FabricanteNomesComerciaisApiList {
  itemId: string;
  unidadeMedidaId: string;
  itemDescricao: string;
  itemInfComplementar: string;
  itemPesoBruto: number;
  itemPesoLiquido: number;
  familiaComercialId: string;
  familiaMaterialId: string;
  grupoEstoqueId: string;
  fabricanteId: string;
  classificacaoFiscalId: string;
  itemRefrigerado: number;
  itemControlado: number;
  tipoProdutoId: string;
  dataImplant: string;
  itemCodEMS: string;
  precoFabrica: number;
  precoFabricaValidadeInicio: string | null;
  precoFabricaValidadeFim: string | null;
  itemCodigoOrigem: string;
  itemCodTributacaoICMS: string;
  itemAliquotaIPI: number;
  itemIdDepto: string | null;
  itemTipoSaida: string | null;
  itemCodRefer: string;
  itemDiferenciado: number;
  itemBonificado: number;
  itemObsoleto: number;
  itemRastreabilidade: number;
  itemConv118: number;
  itemIsentoIcms: number;
  bloqVacinas: number;
  bloqRetinoide: number;
  bloqMisoprostol: number;
  itemCategoria: string | null;
  codigoSap: string;
  codidentific: number;
  autorizaVacinas: number;
  autorizaRetinoide: number;
  itemForma: string | null;
  itemConcentracao: string | null;
  itemQtdEmbalagem: string | null;
  itemPrecaucao: number;
  itemTipoCarga: string | null;
  outros_Medic: string | null;
  vacinas: string | null;
  retinoide: string | null;
  psicotropico: string | null;
  hb: string | null;
  antibiotico: string | null;
  imunosupressor: string | null;
  otc: string | null;
  hospitalar: string | null;
  termolabil: string | null;
  saude: string | null;
  mtart: string | null;
  cateG_ONCO: string | null;
  codcest: string | null;
  isentO_GLOBAL: string | null;
  blister: string | null;
  pack: string | null;
  ind_entrega_futura: string | null;
  eanestetico: string | null;
  desT_ANVI: string | null;
  normat: string | null;
  codigoTuss: string | null;
  zzcaract: string | null;
  desC_DEST_ANVI: string | null;
  zleic: string | null;
  idCaractProdVmi: number;
  congov: string | null;
  itemAtivoPlataforma: number;
  pageNumber: number;
  pageSize: number;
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
  ufOrigem?: string | number | null;
  clienteId?: string | number | null;
  fabricanteId?: string | number | null;
  familiaMaterialId?: string | number | null;
  itemId?: string | number | null;
  pageNumber?: number;
  pageSize?: number;
}

export interface FabricanteGetParams {
  fabricanteNome?: string;
  pageNumber?: number;
  pageSize?: number;
}