import { SelectOptionType } from "gruposc-ui";
import { FabricanteApiList } from "./FabricanteTypes";
import { RepresentanteApiList } from "./RepresentanteTypes";
import { ProdutosApiList } from "./ProdutosTypes";
import { ModalidadesApiList } from "./ModalidadesTypes";

export interface EmpenhoApiList {
  contratoLicitacaoId: string;
  contratoLicitacaoFormatado: string;
  empenhoDocumento: string;
  clienteCNPJFaturamento: string;
  clienteRazaoSocialFaturamento: string;
  ufFaturamento: string;
  filial: string;
  statusEmpenho: string;
  statusFinanceiro: string;
  empenhoData: Date;
  empenhoDataEmissao: Date | null;
  empenhoDataLimiteEntrega: Date | null;
  emissor: string;
  ordemCompraNumero: string;
}

export interface EmpenhoGetParams {
  dataInicio?: Date | string;
  dataFim?: Date | string;
  contratoLicitacaoId?: string;
  empenhoCodigoId?: string;
  empenhoStatusId?: string;
  empenhoSituacao?: string;
  estabelecimentoId?: string;
  ufsFaturamento?: string;
  empenhoOCNumero?: string;
  clienteIdsERP?: string;
  clienteRazaoSocial?: string;
  clienteCNPJ?: string;
  fabricanteId?: string;
  itemId?: string;
  representanteId?: string;
  modalidadeId?: string;
  usuarioId?: string;
  pageSize?: number;
  pageNumber?: number;
}

export interface EmpenhoFilterForm
  extends Omit<
  EmpenhoGetParams,
  | "empenhoStatusId" 
  | "empenhoSituacao"
  | "estabelecimentoId"
  | "ufsFaturamento"
  | "fabricanteId"
  | "itemId"
  | "representanteId"
  | "modalidadeId"
  | "pageSize"
  | "pageNumber"
  > {
    empenhoStatusId: SelectOptionType | null;
    empenhoSituacao: SelectOptionType | null;
    estabelecimentoId: SelectOptionType | null;
    ufsFaturamento: SelectOptionType | null;
    fabricante: FabricanteApiList | null;
    fabricanteId: SelectOptionType | null;
    item: ProdutosApiList | null;
    itemId: SelectOptionType | null;
    representante: RepresentanteApiList | null;
    representanteId: SelectOptionType | null;
    modalidade: ModalidadesApiList | null;
    modalidadeId: SelectOptionType | null;
}

function toApiFilter(
  filter: Partial<EmpenhoFilterForm>,
  pagination?: { pageNumber: number; pageSize: number }
): Partial<EmpenhoGetParams> {
  const cleaned: any = cleanFilter(filter);
  let pagntion = {};

  if (pagination != null) {
    pagntion = { ...pagination, applyPagination: true };
  }

  return {
    ...cleaned,
    empenhoStatusId:
      filter.empenhoStatusId != null ? filter.empenhoStatusId.value : null,
    empenhoSituacao:
      filter.empenhoSituacao != null ? filter.empenhoSituacao.value : null,
    estabelecimentoId:
      filter.estabelecimentoId != null ? filter.estabelecimentoId.value : null,
    ufsFaturamento:
      filter.ufsFaturamento != null ? filter.ufsFaturamento.value : null,
    fabricanteId:
      filter.fabricante != null ? filter.fabricante.fabricanteId : null,
    fabricante: null,
    itemId:
    filter.item != null ? filter.item.itemId : null,
    item: null,
    representanteId:
      filter.representante != null ? filter.representante.representanteId : null,
    representante: null,
    modalidadeId:
      filter.modalidade != null ? filter.modalidade.modalidadeLicitacaoId : null,
    modalidade: null,
    ...pagntion,
  };
}

function cleanFilter<T extends object>(obj: T): Partial<T> {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    const isEmptyArray = Array.isArray(value) && value.length === 0;
    const isEmptyString = value === "";
    const isNullOrUndefined = value === null || value === undefined;

    if (!isEmptyArray && !isEmptyString && !isNullOrUndefined) {
      acc[key as keyof T] = value;
    }

    return acc;
  }, {} as Partial<T>);
}

export interface ItemEmpenho {
  empenhoGradeSeq: string;
  ordemCompraNumero: string;
  contratoLicitacaoSeq: string;
  ordemCompraUsuarioId: string | null;
  ordemCompraData: string | null;
  empenhoItemQtd: string;
  itemId: string;
  itemDescricao: string;
  fabricanteNome: string;
  quantidadeLiberada: string;
  itemSaldoEmpenho: string;
  empenhoItemSaldo: string;
  empenhoItemQtdeValor: string;
  itemSaldoContrato: string;
  nfDevolucao: string;
  enderecoDeEntrega: string;
  empenhoSituacao: string;
  codigoSap: string;
  clienteEnderecoSeq: string;
  empenhoItemValidado: "True" | "False";
  empenhoItemTravado?: "True" | "False";
  acoes?: string;
}

export interface EmpenhoQuery {
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  contratoLicitacaoSeq: number;
  empenhoCodigoId: string;
  tipoPedidoId: string;
  clienteIdFaturamento: number;
}

export interface EmpenhoColomnsTable {
  empenhoGradeSeq: string | number;
  ordemCompraNumero: string | number | null;
  ocEmpenhoSeq?: string | number | null;
  contratoLicitacaoSeq: string | number;
  ordemCompraUsuarioId: string | number;
  ordemCompraData: string;
}

export interface ContratoLicitacaoFaturamento {
  clienteIdFaturamento: number;
  clienteCNPJ: string;
  clienteRazaoSocial: string;
  descricao: string;
  id: string;
}

export interface EmpenhoItemIndividual {
  empenhoGradeSeq: string;
  ordemCompraNumero: string;
  contratoLicitacaoSeq: string;
  ordemCompraUsuarioId: string | null;
  ordemCompraData: string | null;
  empenhoItemQtd: string;
  itemId: string;
  itemDescricao: string;
  fabricanteNome: string;
  quantidadeLiberada: string;
  itemSaldoEmpenho: string;
  empenhoItemSaldo: string;
  empenhoItemQtdeValor: number;
  itemSaldoContrato: string;
  nfDevolucao: string;
  enderecoDeEntrega: string | null;
  empenhoSituacao: string;
  codigoSap: string;
  clienteEnderecoSeq: string;
  empenhoItemValidado: boolean;
  empenhoItemTravado: boolean;
  ordemCompraGerada: boolean;
  tipoEnderecoId: string;
  contratoLicitacaoFaturamento: ContratoLicitacaoFaturamento[];
  usuarioIdAprovacao: string;
  empenhoDataAprovacao: string;
  itemValorNegociado: number;
  clienteIdFaturamento: number;
  empenhoMotivoAprovacao: string;
  isValueInvalid: boolean;
  imagemAprovar: boolean;
}

export interface EmpenhoGradeItemAprovadorEmpenho {
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  contratoLicitacaoSeq: number;
  empenhoCodigoId: string;
  tipoPedidoId: string;
  clienteIdFaturamento: number;
  empenhoGradeSeq: number;
  itemId: string;
  tipoEnderecoId: string;
  itemValorNegociado: number;
  empenhoItemQtdeValor: number;
  empenhoItemValidado: boolean;
}

export interface EmpenhoRequestAprovadorEmpenho {
  empenhoGradeItens: EmpenhoGradeItemAprovadorEmpenho[];
  empenhoMotivoAprovacao: string;
}


export const EmpenhoTypesUtils = {
  toApiFilter,
};


