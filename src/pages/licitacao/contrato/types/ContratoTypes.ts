import { SelectOptionType } from "gruposc-ui";
import {
  ClienteApiList,
  ContratoFormData,
  ContratoItemFormData,
} from "../form/ContratoForm.Schema";
import ClienteService from "../services/ClienteService";
import { ClienteEnderecoApi } from "./ClienteTypes";

const USUARIO_AUTHENTICADO = "JOSE.NETO.EXT";

export interface ChecklistGetApi {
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

export interface ContratoStatusApiList {
  contratoStatusId: string;
  contratoStatusDescricao: string;
}
export interface ContratoUfApiList {
  ufId: string;
}

export type StatusDecisaoApi = "Cadastrado" | "Cancelado" | "EmAndamento"| "Encerrado" | "PendenteAprovacao" | "NaoAprovado";

export interface ContratoDecisaoApiParams {
  contratoStatusId: StatusDecisaoApi;
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  contratoLicitacaoSeq: number;
  motivo: string;
  contratoSituacao: null;
  usuarioId: null;
}

export interface ContratoHistoricoApiList {
  dataHora: string;
  contratoLicitacaoSeq: number;
  usuario: string;
  contratoStatusId: string;
  contratoStatus: string;
  registros: string;
}

export interface CnpjFaturamentoFormApi {
  clienteCNPJ: string;
  clienteRazaoSocial: string;
  clienteIdERP: string;
  representanteNome: string;
  clienteId: number;
  contratoLicitacaoSeq: number;
  estabelecimentoId: string;
  contratoLicitacaoId: string | null;
  contratoLicitacaoFaturamentoSeq: number;
  representanteId: string;
  representanteNomeFaturamento: string;
  vinculado: boolean;
  clienteIdFaturamento: number;
}

export interface ContratoLicitacaoDocumentoFormApi {
  contratoLicitacaoId?: string;
  file?: File;
  clienteId?: number;
  tipoDocumentoId?: string;
  clienteDocumentoSeq?: number;
  clienteIdERP?: string;
  clienteDocumentoDataCadastro?: string;
  clienteDocumentoValidade?: string;
  clienteDocumentoNomeArquivo: string;
  clienteDocumentoValido?: boolean;
  clienteDocumentoObservacoes: string;
  clienteDocumentoArquivo: string;
  clienteDocumentoArquivoExtensao: string;
  usuarioCadastrador?: string;
  clienteDocumentoObrigatorio?: boolean;
  tipoAcaoId?: number;
  clienteDocumentoMensagemAcao?: string;
}

export interface ContratoItemApiList {
  seq: string;
  codigo: string;
  produto: string;
  fabricante: string;
  qtd: number;
  valNegociado: number;
  valFabrica: number;
  percDesconto: number;
  percDescontoCap: number;
  valCompra: number;
  faturados: number;
  saldo: number;
  tipoProduto: string;
  controlado: string;
  licitLab: string;
  statusLab: string | null;
}

export interface DescricaoAprRepDoContratoApiList {
  usuarioId: string
  contratoLicitacaoId?: string
  apvMotivo: string
  apvStatus: string
  apvDataInclusao: string
}

export interface ContratoApiList {
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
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
  contratoStatusDescricao: string | null;
  contratoStatusDescr: string | null;
  contratoLicitacaoProcesso: string;
  usuarioIdAlteracao: string;
  contratoLicitacaoDataAlteracao: string;
  estabelecimentoRazaoSocial: string;
  clienteCNPJ: string;
  clienteRazaoSocial: string;
  usuarioIdCancelamento: string;
  contratoLicitacaoDataCancelamento: string;
  contratoLicitacaoMotivoCancelamento: string;
  contratoLicitacaoDataEncerramento: string;
  modalidadeLicitacaoDescricao: string;
  clienteIdERP: string;
  representanteNome: string;
  motivo: string | null;
  contratoSituacao: string | null;
  ufId: string;
  lojaFormatada: string | null;
  contratoLicitacaoSeq: number;
  acaoJudicial: boolean;
  propostaIdOrigem: number;
  ataRecebida: boolean;
  multa: boolean;
  pathArquivos: string;
  contratoSubStatusId: string | null;
}

export interface ContratoGetParams {
  dataEmissaoInicio?: string;
  dataEmissaoFim?: string;
  modalidadeId?: string[];
  ufCliente?: string[];
  statusLab?: string[];
  itemId?: string[];
  fabricanteId?: string[];
  representanteId?: string[];
  dataVigenciaIni?: string;
  dataVigenciaFim?: string;
  contratoLicitacaoId?: string;
  estabelecimentoId?: string;
  contratoStatusId?: string;
  clienteCNPJ?: string;
  clienteRazaoSocial?: string;
  propostaIdOrigem?: string;
  checklistOrigem?: string;
  licitLab?: string[];
  exportarComo?: string;
  pageSize?: number;
  pageNumber?: number;
}

export interface ContratoFilterForm
  extends Omit<
    ContratoGetParams,
    | "modalidadeId"
    | "ufCliente"
    | "statusLab"
    | "itemId"
    | "fabricanteId"
    | "representanteId"
    | "contratoStatusId"
    | "estabelecimentoId"
    | "licitLab"
    | "pageSize"
    | "pageNumber"
  > {
  modalidadeId: SelectOptionType[];
  ufCliente: SelectOptionType[];
  statusLab: SelectOptionType[];
  itemId: SelectOptionType[];
  fabricanteId: SelectOptionType[];
  representanteId: SelectOptionType[];
  contratoStatusId: SelectOptionType | null;
  estabelecimentoId: SelectOptionType | null;
  licitLab: SelectOptionType[];
}

export interface ContratoApi {
  aprovacao: null;
  contratoLicitacao: {
    acaoJudicial: boolean;
    ataRecebida: boolean;
    clienteId: number;
    contratoLicitacaoBancario: string;
    contratoLicitacaoData: string;
    contratoLicitacaoDataAlteracao: string;
    contratoLicitacaoDataCancelamento: string;
    contratoLicitacaoDataEmissao: string;
    contratoLicitacaoDataEncerramento: string;
    contratoLicitacaoDoctEfetivo: string;
    contratoLicitacaoId: string;
    contratoLicitacaoMotivoCancelamento: string | null;
    contratoLicitacaoObservacoes: string;
    contratoLicitacaoPrazo: number;
    contratoLicitacaoProcesso: string;
    contratoLicitacaoSeq: number;
    contratoLicitacaoValidade: string;
    contratoLicitacaoVigencia: string;
    contratoStatusId: string;
    contratoStatusDescricao: string | null;
    estabelecimentoId: string;
    estabelecimentoDescricao: string;
    modalidadeLicitacaoDescricao: string;
    modalidadeLicitacaoId: number;
    multa: boolean;
    pathArquivos: string;
    propostaIdOrigem: number;
    usuarioId: string;
    usuarioIdAlteracao: string | null;
    usuarioIdCancelamento: string | null;
    contratoSubStatusId: string | null;
    contratoSubStatusDescricao: string | null;
  };
  contratoFaturamento: {
    clienteCNPJ: string;
    clienteId: string;
    clienteIdERP: string;
    clienteIdFaturamento: string;
    clienteRazaoSocial: string;
    contratoLicitacaoFaturamentoSeq: string;
    contratoLicitacaoId: string;
    contratoLicitacaoSeq: string;
    estabelecimentoDescricao: string | null;
    estabelecimentoId: string;
    representanteId: string;
    representanteNome: string | null;
    representanteNomeFaturamento: string;
    vinculado: boolean;
  }[];
  contratoLicitacaoItem: [];
  endereco: [];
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
  filter: Partial<ContratoFilterForm>,
  pagination?: { pageNumber: number; pageSize: number }
): Partial<ContratoGetParams> {
  const cleaned: any = cleanFilter(filter);
  let pagntion = {};

  if (pagination != null) {
    pagntion = { ...pagination, applyPagination: true };
  }

  return {
    ...cleaned,
    fabricanteId:
      filter.fabricanteId.length > 0
        ? filter.fabricanteId.map((item) => String(item.value)).join(",")
        : null,
    modalidadeId:
      filter.modalidadeId.length > 0
        ? filter.modalidadeId.map((item) => String(item.value)).join(",")
        : null,
    statusLab:
      filter.statusLab.length > 0
        ? filter.statusLab.map((item) => String(item.value)).join(",")
        : null,
    representanteId:
      filter.representanteId.length > 0
        ? filter.representanteId.map((item) => String(item.value)).join(",")
        : null,
    licitLab:
      filter.licitLab.length > 0
        ? filter.licitLab.map((item) => String(item.value)).join(",")
        : null,
    itemId:
      filter.itemId.length > 0
        ? filter.itemId.map((item) => String(item.value)).join(",")
        : null,
    ufCliente:
      filter.ufCliente.length > 0
        ? filter.ufCliente.map((item) => String(item.value)).join(",")
        : null,
    contratoStatusId:
      filter.contratoStatusId != null ? filter.contratoStatusId.value : null,
    estabelecimentoId:
      filter.estabelecimentoId != null ? filter.estabelecimentoId.value : null,
    ...pagntion,
  };
}

function toSaveApi(
  formData: ContratoFormData,
  cnpjFaturamentoList: Partial<CnpjFaturamentoFormApi>[],
  enderecoFaturamentoList: Partial<ClienteEnderecoApi>[],
  documentosList: ContratoLicitacaoDocumentoFormApi[],
  listaGridItens: ContratoItemFormData[],
  cnpjFaturamento: ClienteApiList
) {
  /** TODO: mantenho esse comentario só até ajustar o envio para a api */
  let payload: any = {
    contratoLicitacaoId: formData.contratoLicitacaoId,
    clienteId: formData.clienteId?.clienteId,
    estabelecimentoId: formData.estabelecimentoId.value,
    contratoLicitacaoSeq: formData.contratoLicitacaoSeq,
    representanteId: formData.clienteId?.representanteId, // ajustar para pegar do cliente id
    modalidadeLicitacaoId: formData.modalidadeLicitacaoId.value,
    // contratoLicitacaoData: "2025-09-01T17:43:05.167Z",
    contratoLicitacaoVigencia: formData.contratoLicitacaoVigencia,
    contratoLicitacaoValidade: formData.contratoLicitacaoValidade,
    contratoLicitacaoPrazo: formData.contratoLicitacaoPrazo,
    contratoLicitacaoBancario: formData.contratoLicitacaoBancario,
    contratoLicitacaoDoctEfetivo: formData.contratoLicitacaoDoctEfetivo,
    contratoLicitacaoObservacoes: formData.contratoLicitacaoObservacoes,
    usuarioId: USUARIO_AUTHENTICADO,
    contratoLicitacaoDataEmissao: formData.contratoLicitacaoDataEmissao,
    // contratoStatusId: "string",
    contratoLicitacaoProcesso: formData.contratoLicitacaoProcesso,
    // usuarioIdAlteracao: "string",
    // contratoLicitacaoDataAlteracao: "2025-09-01T17:43:05.167Z",
    // usuarioIdCancelamento: "string",
    // contratoLicitacaoDataCancelamento: "2025-09-01T17:43:05.167Z",
    // contratoLicitacaoMotivoCancelamento: "string",
    // contratoLicitacaoDataEncerramento: "2025-09-01T17:43:05.167Z",
    acaoJudicial: formData.acaoJudicial ?? false,
    propostaIdOrigem: formData.propostaIdOrigem,
    ataRecebida: formData.ataRecebida ?? false,
    multa: formData.multa ?? false,
    // contratoStatusDescricao: "string",
    pathArquivos: formData.pathArquivos,
    contratoSubStatusId: formData.contratoSubStatusId.value,
    faturamentos: cnpjFaturamentoList?.map((item) => ({
      contratoLicitacaoId: item.contratoLicitacaoId,
      clienteId: item.clienteId,
      estabelecimentoId: item.estabelecimentoId,
      contratoLicitacaoSeq: item.contratoLicitacaoSeq,
      clienteIdFaturamento: item.clienteIdFaturamento,
      contratoLicitacaoFaturamentoSeq: item.contratoLicitacaoFaturamentoSeq,
    })),
    enderecos: enderecoFaturamentoList?.map((item) => ({
      ...item,
    })),
    itens: [
      // {
      //   contratoLicitacaoId: "string",
      //   clienteId: 0,
      //   estabelecimentoId: "string",
      //   itemId: "string",
      //   contratoLicitacaoSeq: 0,
      //   fabricanteId: "string",
      //   itemQuantidade: 0,
      //   itemValorNegociado: 0,
      //   itemPrecoFabrica: 0,
      //   itemValorDesconto: 0,
      //   itemQuantidadeFaturada: 0,
      //   itemSaldoContrato: 0,
      //   itemValorDescontoCAP: 0,
      //   precoCompra: 0,
      //   licitLab: "string",
      //   statusLab: "string",
      //   sequencEdital: "string",
      // },
    ],
    documentos: [
      // {
      //   contratoLicitacaoId: "string",
      //   clienteId: 0,
      //   estabelecimentoId: "string",
      //   contratoLicitacaoSeq: 0,
      //   contratoDoctoSeq: 0,
      //   contratoDoctoNomeArquivo: "string",
      //   contratoDoctoArquivo: "string",
      //   contratoDoctoExtensao: "string",
      //   contratoDoctoDataEmissao: "2025-09-01T17:43:05.167Z",
      //   usuarioId: "string",
      //   contratoDoctoObservacoes: "string",
      // },
    ],
  };
  return payload;
}

async function loadDataForm(data: ContratoApi): Promise<{
  formData: ContratoFormData;
  cnpjFaturamento: Partial<CnpjFaturamentoFormApi>[];
  enderecoFaturamento: Partial<ClienteEnderecoApi>[];
  documentos: ContratoLicitacaoDocumentoFormApi[];
}> {
  const clienteId: ClienteApiList = {
    clienteId: data?.contratoLicitacao?.clienteId,
  };

  if (clienteId?.clienteId != null) {
    const data = await ClienteService.get({
      clienteId: String(clienteId?.clienteId),
    });

    if (Array.isArray(data) && data.length > 0) {
      const cliente = data[0];
      clienteId.clienteCNPJ = cliente.clienteCNPJ;
      clienteId.clienteIdERP = cliente.clienteIdERP;
      clienteId.clienteIdSap = cliente.clienteIdSap;
      clienteId.clienteRazaoSocial = cliente.clienteRazaoSocial;
      clienteId.clienteTipoCredito = cliente.clienteTipoCredito;
      clienteId.representanteId = cliente.representanteId;
      clienteId.representanteNome = cliente.representanteNome;
      clienteId.ufId = cliente.ufId;
    }
  }

  return Promise.resolve({
    formData: {
      acaoJudicial: data?.contratoLicitacao?.acaoJudicial ?? false,
      ataRecebida: data?.contratoLicitacao?.ataRecebida ?? false,
      multa: data?.contratoLicitacao?.multa ?? false,
      contratoLicitacaoId: data?.contratoLicitacao?.contratoLicitacaoId,
      clienteId,
      estabelecimentoId: {
        // posso pegar no front
        value: data?.contratoLicitacao?.estabelecimentoId,
        label: data?.contratoLicitacao?.estabelecimentoDescricao,
      },
      contratoLicitacaoSeq: data?.contratoLicitacao?.contratoLicitacaoSeq,
      modalidadeLicitacaoId: {
        label: data?.contratoLicitacao?.modalidadeLicitacaoDescricao,
        value: data?.contratoLicitacao?.modalidadeLicitacaoId,
      },
      contratoLicitacaoVigencia:
        data?.contratoLicitacao?.contratoLicitacaoVigencia,
      contratoLicitacaoValidade:
        data?.contratoLicitacao?.contratoLicitacaoValidade,
      contratoLicitacaoPrazo: data?.contratoLicitacao?.contratoLicitacaoPrazo,
      contratoLicitacaoBancario:
        data?.contratoLicitacao?.contratoLicitacaoBancario,
      contratoLicitacaoDoctEfetivo:
        data?.contratoLicitacao?.contratoLicitacaoDoctEfetivo,
      contratoLicitacaoObservacoes:
        data?.contratoLicitacao?.contratoLicitacaoObservacoes,
      contratoLicitacaoDataEmissao:
        data?.contratoLicitacao?.contratoLicitacaoDataEmissao,
      contratoStatusId: data?.contratoLicitacao?.contratoStatusId,
      contratoLicitacaoProcesso:
        data?.contratoLicitacao?.contratoLicitacaoProcesso,
      contratoLicitacaoDataEncerramento:
        data?.contratoLicitacao?.contratoLicitacaoDataEncerramento,
      propostaIdOrigem: data?.contratoLicitacao?.propostaIdOrigem,
      contratoStatusDescricao: data?.contratoLicitacao?.contratoStatusDescricao, // cade esse campo?
      pathArquivos: data?.contratoLicitacao?.pathArquivos,
      contratoSubStatusId: {
        label: data?.contratoLicitacao.contratoSubStatusDescricao,
        value: data?.contratoLicitacao.contratoSubStatusId,
      },
    },
    cnpjFaturamento: data.contratoFaturamento?.map((item) => ({
      clienteCNPJ: item.clienteCNPJ,
      clienteRazaoSocial: item.clienteRazaoSocial,
      clienteIdERP: item.clienteIdERP,
      representanteNome: item.representanteNome,
      clienteId: Number(item.clienteId),
      contratoLicitacaoSeq: Number(item.contratoLicitacaoSeq),
      estabelecimentoId: item.estabelecimentoId,
      contratoLicitacaoId: item.contratoLicitacaoId,
      contratoLicitacaoFaturamentoSeq: Number(
        item.contratoLicitacaoFaturamentoSeq
      ),
      representanteId: item.representanteId,
      representanteNomeFaturamento: item.representanteNomeFaturamento,
      vinculado: item.vinculado,
      clienteIdFaturamento: Number(item.clienteIdFaturamento),
    })),
    enderecoFaturamento: [],
    documentos: [],
  });
}

export const ContratoTypesUtils = {
  toApiFilter,
  toSaveApi,
  loadDataForm,
};
