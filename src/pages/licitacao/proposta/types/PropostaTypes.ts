import dayjs from "dayjs";
import {
  ChecklistFormData,
  ChecklistItemFormData,
} from "../form/PropostaForm.Schema";
import {
  PropostaStatus
} from '../constants/PropostaConstants';

import { ClienteApiList } from "./ClienteTypes";
import { SelectOptionType } from "gruposc-ui";
type Option<T = string> = {
  label: string;
  value: T;
};

type NullableOption<T = string> = Option<T> | null;


export interface PropostaGetApi1 {
  propostaId: number;
  checklistOrigem: number;
  ksClienteId: number;
  statusProcesso: string;
  orgaoCnpj: string;
  orgaoRazaoSocial: string;
  analistaResponsavel: string;
  orgaoModalidadeId: string;
  orgaoAcaoJudicial: boolean;
  orgaoUf: string;
  orgaoTimbrado: boolean;
  orgaoSignatario: string;
  orgaoIcms: number;
  edital: string;
  processo: string;
  estabelecimentoId: string;
  empresaCnpj: string;
  empresaIe: string;
  empresaRazaoSocial: string;
  empresaUF: string;
  empresaTelefone: string;
  empresaEmail: string;
  empresaEndereco: string;
  empresaDadosBancarios: string;
  empresaObs: string;
  dataCriacao: string; // ISO datetime
  dataProposta: string; // ISO datetime
  dataSessao: string; // ISO datetime
  dataRetomada: string | null;
  dataAdjudicacao: string | null;
  dataHomologacao: string | null;
  dataLiberacaoContrato: string | null;
  localEntrega: string;
  vigenciaContrato: string;
  validadeProposta: string;
  prazoEntrega: string;
  prazoPagamento: string;
  frete: string;
  responsCaptacao: string;
  validadeProduto: string;
  declaracoes: string;
  portalPago: string | null;
  pathArquivos: string | null;
  author_LoginId: string;
  listPropostaItem: {
    propostaId: number;
    sequencia: number;
    sequencEdital: string;
    itemId: string;
    itemNome: string;
    itemRegistrado: boolean;
    principioAtivo: string;
    ean: string;
    rms: string;
    codGGREM: string;
    validade: string;
    procedencia: string;
    fabricante: string;
    unidade: string;
    qtdePorEmbalagem: number;
    qtdeEdital: number;
    valorUnitOfertado: number;
    valorTotalItem: number;
    statusItem: string;
    resultado: string;
    valorInicial: number | null;
    valorFinal: number | null;
    licitLab: string | null;
    statusLab: string | null;
    precoUnitMinimo: number | null;
    listConcorrentes: {
      propostaId: number;
      sequencEdital: string;
      posicao: number;
      colocacao: number;
      nomeConcorrente: string;
      marcaProduto: string;
      notas: string;
      valorInicial: number;
      valorFinal: number;
    }[];
  }[];
  contratoLicitacao: ContratoLicitacao;
}

export interface PropostaItem {

}

export interface Concorrente {

}

export interface ContratoLicitacao {
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  contratoLicitacaoSeq: number;
  representanteId: string;
  modalidadeLicitacaoId: number;
  contratoLicitacaoData: string;
  contratoLicitacaoVigencia: string;
  contratoLicitacaoValidade: string;
  contratoLicitacaoPrazo: number;
  contratoLicitacaoBancario: string;
  contratoLicitacaoDoctEfetivo: string;
  contratoLicitacaoObservacoes: string;
  usuarioId: string;
  contratoLicitacaoDataEmissao: string;
  contratoStatusId: string;
  contratoLicitacaoProcesso: string;
  usuarioIdAlteracao: string;
  contratoLicitacaoDataAlteracao: string;
  usuarioIdCancelamento: string;
  contratoLicitacaoDataCancelamento: string;
  contratoLicitacaoMotivoCancelamento: string;
  contratoLicitacaoDataEncerramento: string;
  acaoJudicial: boolean;
  propostaIdOrigem: number;
  ataRecebida: boolean;
  multa: boolean;
  pathArquivos: string;
  contratoSubStatusId: string;
}



export interface PropostaGetApi {
  checkListId: number;
  clienteCNPJ: string;
  clienteId: number;
  razao: string;
  uf: string;
  prazoEntregaDias: number;
  nivelImportanciaId: string;
  modalidadeId: string;
  valorTotal: number;
  icms: number;
  totalTitulo: number;
  titulosAcima: number;
  vigencia: string;
  tipoCliente: string;
  cod: string;
  dtAbertura: string;
  dtLimite: string;
  dtCredenc: string;
  formaEnvioId: string;
  cap: string;
  processo: string;
  edital: string;
  dtEnvioDoc: string;
  observacao: string;
  responsCaptacao: string;
  responsAutoriz: string;
  responsConferenc1: string;
  responsConferenc2: string;
  status: string;
  capPorcent: number;
  obsSupervisor: string;
  validadeExigida: string;
  dataCriacao: string;
  portalPago: string;
  pathArquivos: string;
  itens: {
    itemLicitacaoId: number;
    checkListId: number;
    itemNome: string;
    laboratorio: string;
    valorUnitario: number;
    valorTotal: number;
    estabelecimentoId: string;
    itemRegistrado: string;
    sequencia: string;
    itemId: string;
    qtdUNDCXA: number;
    qtdEdital: number;
    desconto: number;
    regime: string;
    valorMinLance: number;
    autorizado: string;
    acaoJuridica: string;
    descontAcaoJurid: number;
    dataRetornoLab: string;
    capAplicado: string;
    valorUnitDesc: number;
    licitLab: string;
    fabricanteId: string;
    valorCompraCx: number;
    meEpp: string;
    dataSolicitacao: string;
    codigoSap: string;
  }[];
}

export interface PropostaApiList {
  propostaId?: number;
  dataSessao?: string;
  dataProposta?: string;
  dataRetomada?: string;
  dataAdjudicacao?: string;
  dataHomologacao?: string;
  dataLiberacaoContrato?: string;
  statusProcesso?: string;
  checkListOrigem?: number;
  orgaoRazaoSocial?: string;
  orgaoUf?: string;
  edital?: string;
  lojaDescr?: string;
}


export interface PropostaNovoApiList {
  checkListId?: number;
  status?: string;
  clienteCNPJ?: string;
  clienteId?: number;
  razao?: string;
  uf?: string;
  icms?: number;
  totalTitulo?: number;
  responsCaptacao?: string;
  valorTotal?: number;
  dataCriacao?: string;
  dtAbertura?: string;
}

export interface PropostaNovoApiList {
  propostaId?: number;
  dataSessao?: string;
  dataProposta?: string;
  dataRetomada?: string;
  dataAdjudicacao?: string;
  dataHomologacao?: string;
  dataLiberacaoContrato?: string;
  statusProcesso?: string;
  checkListOrigem?: number;
  orgaoRazaoSocial?: string;
  orgaoUf?: string;
  edital?: string;
  lojaDescr?: string;
}

export interface PropostaGetParams {

  propostaId?: string;
  checkListOrigem?: string;
  dataSessaoInicio?: string;
  dataSessaoFim?: string;
  modalidadeId?: string;
  orgaoRazaoSocial?: string;
  orgaoCnpj?: string;
  orgaoUF?: string[];
  edital?: string;
  processo?: string;
  itensId?: string;
  fabricantes?: string;
  statusItens?: string;
  analistasResponsaveis?: string;
  modalidade?: string;
  status?: string;
  statusProcesso?: string;
  orgaoUf?: string;
  produto?: string;
  fabricante?: string;
  aplicarPaginacao?: boolean;
  pageNumber?: number;
  pageSize?: number;
  exportarComo?: string;
  checkListId?: string;
  clienteNome?: string;
  clienteCnpj?: string;
  dataCriacaoDe?: string;
  dataCriacaoAte?: string;


}

export interface ChecklistFilterForm
  extends Omit<
    PropostaGetParams,
    | "modalidadeId"
    | "modalidade"
    | "status"
    | "statusItens"
    | "statusProcesso"
    | "orgaoUf"
    | "itensId"
    | "fabricantes"
    | "analistasResponsaveis"
    | "aplicarPaginacao"
    | "pageSize"
    | "pageNumber"
  > {

  modalidade: Option<number>[];
  modalidadeId: Option<number>[];
  status: Option[];
  statusItens: Option[];
  statusProcesso: Option[];
  orgaoUf: Option[];
  itensId: Option[];
  fabricantes: Option[];
  analistasResponsaveis: Option[];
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

function toApiFilter(
  filter: Partial<ChecklistFilterForm>,
  pagination?: { pageNumber: number; pageSize: number }
): PropostaGetParams {
  const cleaned = cleanFilter(filter);
  let pagntion = {};

  if (pagination != null) {
    pagntion = { ...pagination, applyPagination: true };
  }

  return {
    ...cleaned,
    modalidade: cleaned.modalidade?.map?.((item) => item.value).join(','),
    modalidadeId: cleaned.modalidadeId?.map?.((item) => item.value).join(','),
    status: cleaned.status?.map?.((item) => item.value).join(','),
    statusItens: cleaned.statusItens?.map?.((item) => item.value).join(','),
    statusProcesso: cleaned.statusProcesso?.map?.((item) => item.value).join(','),
    orgaoUf: cleaned.orgaoUf?.map?.((item) => item.value).join(','),
    itensId: cleaned.itensId?.map?.((item) => item.value).join(','),
    fabricantes: cleaned.fabricantes?.map?.((item) => item.value).join(','),
    analistasResponsaveis: cleaned.analistasResponsaveis?.map?.((item) => item.value).join(','),
    ...pagntion,
  };
}

function toSaveApi(
  data: ChecklistFormData,
  itens: ChecklistItemFormData[],

) {
  const payload = {
    propostaId: data.propostaId ?? null,
    checklistOrigem: data.checklistOrigem ?? null,
    ksClienteId: data.ksClienteId ?? null,
    statusProcesso: data.statusProcesso?.value ?? null,
    orgaoCnpj: data.orgaoCnpj ?? "",
    orgaoRazaoSocial: data.orgaoRazaoSocial ?? "",
    analistaResponsavel: data.analistaResponsavel?.value.toString() ?? "",
    orgaoModalidadeId: data.orgaoModalidadeId?.value.toString() ?? "",
    orgaoAcaoJudicial: data.orgaoAcaoJudicial ?? false,
    orgaoUf: data.orgaoUf ?? "",
    orgaoTimbrado: data.orgaoTimbrado ?? false,
    orgaoSignatario: data.orgaoSignatario?.value.toString() ?? "",
    orgaoIcms: Number(data.orgaoIcms ?? 0),
    edital: data.edital ?? "",
    processo: data.processo ?? "",
    estabelecimentoId: data.estabelecimentoId ?? "",
    empresaCnpj: data.empresaCnpj ?? "",
    empresaIe: data.empresaIe ?? "",
    empresaRazaoSocial: data.empresaRazaoSocial ?? "",
    empresaUF: data.empresaUF ?? "",
    empresaTelefone: data.empresaTelefone ?? "",
    empresaEmail: data.empresaEmail ?? "",
    empresaEndereco: data.empresaEndereco ?? "",
    empresaDadosBancarios: data.empresaDadosBancarios?.value.toString() ?? "",
    empresaObs: data.empresaObs ?? "",
    dataCriacao: dayjs(data.dataCriacao).isValid() ? data.dataCriacao : null,
    dataProposta: dayjs(data.dataProposta).isValid() ? data.dataProposta : null,
    dataSessao: dayjs(data.dataSessao).isValid() ? data.dataSessao : null,
    dataRetomada: dayjs(data.dataRetomada).isValid() ? data.dataRetomada : null,
    dataAdjudicacao: dayjs(data.dataAdjudicacao).isValid()
      ? data.dataAdjudicacao
      : null,
    dataHomologacao: dayjs(data.dataHomologacao).isValid()
      ? data.dataHomologacao
      : null,
    dataLiberacaoContrato: dayjs(data.dataLiberacaoContrato).isValid()
      ? data.dataLiberacaoContrato
      : null,
    localEntrega: data.localEntrega ?? "",
    vigenciaContrato: data.vigenciaContrato ?? "",
    validadeProposta: data.validadeProposta ?? "",
    prazoEntrega: data.prazoEntrega ?? "",
    prazoPagamento: data.prazoPagamento ?? "",
    frete: data.frete ?? "",
    validadeProduto: data.validadeProduto ?? "",
    declaracoes: data.declaracoes ?? "",
    portalPago: data.portalPago ?? "",
    pathArquivos: data.pathArquivos ?? "",

    // Lista de Itens no novo formato
    listPropostaItem: itens.map((item) => ({
      propostaId: item.propostaId ?? null,
      sequencia: item.sequencia ?? null,
      sequencEdital: item.sequencEdital ?? "",
      itemId: item.itemId ?? "",
      itemNome: item.itemNome ?? "",
      itemRegistrado: item.itemRegistrado ?? false,
      principioAtivo: item.principioAtivo ?? "",
      ean: item.ean ?? "",
      rms: item.rms ?? "",
      codGGREM: item.codGGREM ?? "",
      validade: item.validade ?? "",
      procedencia: item.procedencia ?? "",
      fabricante: item.fabricante ?? "",
      unidade: item.unidade ?? "",
      qtdePorEmbalagem: Number(item.qtdePorEmbalagem ?? 0),
      qtdeEdital: Number(item.qtdeEdital ?? 0),
      valorUnitOfertado: Number(item.valorUnitOfertado ?? 0),
      valorTotalItem: Number(item.valorTotalItem ?? 0),
      statusItem: item.statusItem ?? "",
      resultado: item.resultado ?? "",
      valorInicial: Number(item.valorInicial ?? 0),
      valorFinal: Number(item.valorFinal ?? 0),
      licitLab: item.licitLab ?? "",
      statusLab: item.statusLab ?? "",
      precoUnitMinimo: Number(item.precoUnitMinimo ?? 0),
      listConcorrentes: [],
    })),
  };

  return payload;
}


function loadDataForm(
  checklistData: PropostaGetApi1,
  dataCnpj: ClienteApiList[],
  formasEnvio: SelectOptionType[],
  modalidades: SelectOptionType[],
  responsaveis: SelectOptionType[],
  signatarios: SelectOptionType[],
  analistas: SelectOptionType[],
  dadosbancarios: SelectOptionType[],
) {

  const formData = {
    ...checklistData,
    orgaoModalidadeId:
      modalidades.find(
        (item) => String(item.value) === String(checklistData.orgaoModalidadeId)
      ) ?? undefined,
    statusProcesso: PropostaStatus[checklistData.statusProcesso] ?? undefined,
    analistaResponsavel: analistas.find(
      (item) => String(item.value) === String(checklistData.analistaResponsavel)
    ) ?? undefined,
    orgaoSignatario: signatarios.find(
      (item) => String(item.value) === String(checklistData.orgaoSignatario)
    ) ?? undefined,
    empresaDadosBancarios: dadosbancarios.find(
      (item) => String(item.value) === String(checklistData.empresaDadosBancarios)
    ) ?? undefined,

  };

  const prdItens: ChecklistItemFormData[] = checklistData.listPropostaItem.map((item) => ({
    sequencia: item.sequencia,
    sequencEdital: item.sequencEdital,
    propostaId: item.propostaId,
    itemId: item.itemId,
    itemNome: item.itemNome,
    principioAtivo: item.principioAtivo,
    licitLab: item.licitLab,
    ean: item.ean,
    codGGREM: item.codGGREM,
    validade: item.validade,
    procedencia: item.procedencia,
    fabricante: item.fabricante,
    unidade: item.unidade,
    rms: item.rms,
    valorUnitOfertado: item.valorUnitOfertado,
    qtdeEdital: item.qtdeEdital,
    qtdePorEmbalagem: item.qtdePorEmbalagem,
    valorTotalItem: item.valorTotalItem,
    statusItem: item.statusItem,
    statusLab: item.statusLab,
    resultado: item.resultado,
    valorFinal: item.valorFinal,
    valorInicial: item.valorInicial,
    precoUnitMinimo: item.precoUnitMinimo,
    listConcorrentes: item.listConcorrentes

  }));

  return { formData, prdItens };
}

export const ChecklistTypesUtils = {
  toApiFilter,
  toSaveApi,
  loadDataForm,
};
