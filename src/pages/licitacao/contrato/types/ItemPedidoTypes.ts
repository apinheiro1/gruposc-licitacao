export interface ItemPedidosParams {
  itemId: string;
  clienteId: number;
  ufOrigem: string;
  ufDestino: string;
  unidadeMedidaId?: string;
  familiaComercialId?: string;
  familiaMaterialId?: string;
  grupoEstoqueId?: string;
  fabricanteId?: string;
  classificacaoFiscalId?: string;
  isContrato: boolean;
}

export interface GetPrecoFabricaParams {
  itemId: string;
  ufDestino: string;
  tabelaPrecoFabrica?: number;
}

export interface GetTabelaPrecoParams {
  itemId: string;
  estabelecimentoId: string;
  unidadeNegocioId: string;
  ufDestino: string;
  clienteIdErp?: string;
}

export interface GetItemFiltroParams {
  filtro?: string;
}

export interface ItemPedidosApiList {
  cateG_ONCO: string | null;
  classeFiscalACF: string | null;
  classeFiscalId: string | null;
  classificacaoFiscalDescricao: string;
  classificacaoFiscalId: string;
  codSAPFornec: string | null;
  codcest: string | null;
  coeficienteDesconto: number | null;
  coeficienteTribEstab: number | null;
  convenio87: string | null;
  dataImplant: string;
  eanestetico: string | null;
  fabricanteNome: string;
  fabricanteNomeAbreviado: string;
  familiaComercialDescricao: string;
  familiaComercialId: string;
  familiaMaterialDescricao: string;
  familiaMaterialId: string;
  grupoEstoqueDescricao: string;
  grupoEstoqueId: string;
  isentO_GLOBAL: boolean | null;
  isentoFrete: boolean | null;
  itemControlado: boolean;
  itemDescricao: string;
  itemId: string;
  itemInfComplementar: string;
  itemPesoBruto: number;
  itemPesoLiquido: number;
  itemPrecoFabrica: number | null;
  itemRefrigerado: boolean;
  mtart: string | null;
  precoFabrica: number;
  representanteIdSap: string | null;
  resolucao13: string | null;
  tipoProdutoId: string;
  ufIdDestino: string | null;
  unidadeMedidaDescricao: string;
  unidadeMedidaSigla: string;
  fabricanteIE: string;
  fabricanteEndereco: string;
  paisId: string;
  fabricanteTelefone: string;
  fabricanteTelefone2: string;
  fabricanteContato: string;
  fabricanteEmail: string;
  fabricanteObservacoes: string;
  classificacaoFiscalNCM: string;
  itemCodEMS: string;
  itemDiferenciado: boolean;
  itemBonificado: boolean;
  itemObsoleto: boolean;
  itemCodigoOrigem: string;
  itemCodRefer: string;
  fabricanteId: string;
  itemAliquotaIPI: number;
  itemIdDepto: number;
  itemTipoSaida: number;
  itemCodTributacaoICMS: string;
  precoFabricaValidadeInicio: string;
  precoFabricaValidadeFim: string;
}


export interface ItemPedidoAddContratoApi {
  itemId: "string";
  unidadeMedidaId: "string";
  itemDescricao: "string";
  itemInfComplementar: "string";
  itemPesoBruto: 0;
  itemPesoLiquido: 0;
  familiaComercialId: "string";
  familiaMaterialId: "string";
  grupoEstoqueId: "string";
  fabricanteId: "string";
  classificacaoFiscalId: "string";
  itemRefrigerado: true;
  itemControlado: true;
  tipoProdutoId: "string";
  dataImplant: "2025-09-08T12:10:23.297Z";
  itemCodEMS: "string";
  precoFabrica: 0;
  itemCodigoOrigem: "string";
  itemCodTributacaoICMS: "string";
  itemAliquotaIPI: 0;
  itemCodRefer: "string";
  itemObsoleto: true;
  itemConv118: true;
  itemIsentoIcms: true;
  itemCategoria: "string";
  codigoSap: "string";
  codidentific: 0;
  itemForma: "string";
  itemConcentracao: "string";
  itemQtdEmbalagem: "string";
  itemTipoCarga: "string";
}
