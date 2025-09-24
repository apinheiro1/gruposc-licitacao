import { ContratoItemFormData } from "../form/ContratoForm.Schema";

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
  itemForma: string | null;
  itemConcentracao: string | null;
  itemQtdEmbalagem: string | null;
  itemTipoCarga: string | null;
  itemCategoria: string | null;
  itemConv118: boolean;
  codidentific: number;
}

function mapItemPedidosToPedidoItem(
  item: ItemPedidosApiList
): ContratoItemFormData {
  return {
    itemId: item.itemId,
    unidadeMedidaId: item.unidadeMedidaSigla,
    itemDescricao: item.itemDescricao,
    itemInfComplementar: item.itemInfComplementar,
    itemPesoBruto: item.itemPesoBruto,
    itemPesoLiquido: item.itemPesoLiquido,
    familiaComercialId: item.familiaComercialId,
    familiaMaterialId: item.familiaMaterialId,
    grupoEstoqueId: item.grupoEstoqueId,
    fabricanteId: item.fabricanteId,
    classificacaoFiscalId: item.classificacaoFiscalId,
    itemRefrigerado: item.itemRefrigerado,
    itemControlado: item.itemControlado,
    tipoProdutoId: item.tipoProdutoId,
    dataImplant: item.dataImplant,
    itemCodEMS: item.itemCodEMS,
    precoFabrica: item.precoFabrica,
    itemCodigoOrigem: item.itemCodigoOrigem,
    itemCodTributacaoICMS: item.itemCodTributacaoICMS,
    itemAliquotaIPI: item.itemAliquotaIPI,
    itemCodRefer: item.itemCodRefer,
    itemObsoleto: item.itemObsoleto,
    codigoSap: item.codSAPFornec,
    itemIsentoIcms: item.isentoFrete,
    itemConv118: item.itemConv118,
    itemCategoria: item.itemCategoria,
    codidentific: item.codidentific,
    itemForma: item.itemForma,
    itemConcentracao: item.itemConcentracao,
    itemQtdEmbalagem: item.itemQtdEmbalagem,
    itemTipoCarga: item.itemTipoCarga,
    fabricanteNome: item.fabricanteNome,
    fabricanteNomeAbreviado: item.fabricanteNomeAbreviado,

    saldo: 0,
    faturados: 0,
    sequencEdital: "",
    licitLab: "",
    statusLab: null,
    itemValorDesconto: 0,
    itemValorDescontoCAP: 0,
    precoCompra: 0,
    quantidade: 0,
    valorNegociado: 0,
  };
}

export const ItemPedidoTypesUtils = {
  mapItemPedidosToPedidoItem,
};
