import { SelectOptionType } from "gruposc-ui";
import {
  ClienteApiList,
  ContratoFormData,
  ContratoItemFormData,
} from "../form/ContratoForm.Schema";
import ClienteService from "../services/ClienteService";
import { ClienteEnderecoApi } from "./ClienteTypes";
import dayjs from "dayjs";

const USUARIO_AUTHENTICADO = "jose.neto.ext";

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

export type StatusDecisaoApi =
  | "Cadastrado"
  | "Cancelado"
  | "EmAndamento"
  | "Encerrado"
  | "PendenteAprovacao"
  | "NaoAprovado";

export interface ContratoDecisaoApiParams {
  contratoStatusId: StatusDecisaoApi;
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  contratoLicitacaoSeq: number;
  motivo: string;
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
  clienteId?: number;
  estabelecimentoId?: string;
  contratoLicitacaoSeq?: number;
  contratoDoctoSeq?: number;
  contratoDoctoNomeArquivo?: string;
  contratoDoctoArquivo?: string;
  contratoDoctoExtensao?: string;
  contratoDoctoDataEmissao?: string;
  usuarioId?: string;
  contratoDoctoObservacoes?: string;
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
  usuarioId: string;
  contratoLicitacaoId?: string;
  apvMotivo: string;
  apvStatus: string;
  apvDataInclusao: string;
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
  itens: [];
  enderecos: [];
  documentos: {
    clienteId: number;
    contratoDoctoArquivo: string;
    contratoDoctoDataEmissao: string;
    contratoDoctoExtensao: string;
    contratoDoctoNomeArquivo: string;
    contratoDoctoObservacoes: string;
    contratoDoctoSeq: number;
    contratoLicitacaoId: string;
    contratoLicitacaoSeq: number;
    estabelecimentoId: string;
    usuarioId: string;
  }[];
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
  let payload: any = {
    contratoLicitacao: {
      contratoLicitacaoId: formData.contratoLicitacaoId,
      clienteId: formData.clienteId?.clienteId,
      estabelecimentoId: formData.estabelecimentoId.value,
      contratoLicitacaoSeq: formData.contratoLicitacaoSeq ?? null,
      representanteId: formData.clienteId?.representanteId,
      modalidadeLicitacaoId: formData.modalidadeLicitacaoId.value,
      contratoLicitacaoVigencia: formData.contratoLicitacaoVigencia,
      contratoLicitacaoValidade: formData.contratoLicitacaoValidade,
      contratoLicitacaoPrazo: formData.contratoLicitacaoPrazo,
      contratoLicitacaoBancario: formData.contratoLicitacaoBancario,
      contratoLicitacaoDoctEfetivo: formData.contratoLicitacaoDoctEfetivo,
      contratoLicitacaoObservacoes: formData.contratoLicitacaoObservacoes ?? "",
      usuarioId: USUARIO_AUTHENTICADO,
      contratoLicitacaoData: formData.contratoLicitacaoData,
      contratoLicitacaoDataEmissao: formData.contratoLicitacaoDataEmissao,
      contratoLicitacaoDataAlteracao:
        formData.contratoLicitacaoDataAlteracao ?? null,
      contratoLicitacaoDataCancelamento:
        formData.contratoLicitacaoDataCancelamento ?? null,
      contratoLicitacaoDataEncerramento:
        formData.contratoLicitacaoDataEncerramento ?? null,
      contratoStatusDescricao: formData.contratoStatusDescricao ?? null,
      contratoStatusId: formData.contratoStatusId ?? "PendenteAprovacao",
      contratoLicitacaoProcesso: formData.contratoLicitacaoProcesso,
      usuarioIdAlteracao: null,
      usuarioIdCancelamento: null,
      acaoJudicial: formData.acaoJudicial ?? false,
      propostaIdOrigem: formData.propostaIdOrigem ?? null,
      ataRecebida: formData.ataRecebida ?? false,
      multa: formData.multa ?? false,
      pathArquivos: formData.pathArquivos,
      contratoSubStatusId: formData.contratoSubStatusId.value,
      contratoLicitacaoMotivoCancelamento: "",
    },
    faturamentos: cnpjFaturamentoList?.map((item) => ({
      clienteId: item.clienteId,
    })),
    enderecos: enderecoFaturamentoList,
    itens: listaGridItens.map((item) => ({
      ...item,
      contratoLicitacaoId: item.contratoLicitacaoId ?? formData.contratoLicitacaoId ?? null,
      clienteId: item.clienteId ?? formData.clienteId?.clienteId,
      estabelecimentoId: item.estabelecimentoId ?? formData.estabelecimentoId.value,
      contratoLicitacaoSeq: item.contratoLicitacaoSeq ?? formData.contratoLicitacaoSeq ?? null,
    })),
    documentos: [
      ...documentosList.map((item) => ({
        contratoLicitacaoId: item.contratoLicitacaoId ?? null,
        clienteId: item.clienteId ?? formData.clienteId?.clienteId,
        estabelecimentoId:
          item.estabelecimentoId ?? formData.estabelecimentoId.value,
        contratoLicitacaoSeq: item.contratoLicitacaoSeq ?? null,
        contratoDoctoSeq: item.contratoDoctoSeq ?? null,
        contratoDoctoNomeArquivo: item.contratoDoctoNomeArquivo,
        contratoDoctoArquivo: item.contratoDoctoArquivo,
        contratoDoctoExtensao: item.contratoDoctoExtensao,
        contratoDoctoDataEmissao: item.contratoDoctoDataEmissao ?? null,
        usuarioId: item.usuarioId ?? USUARIO_AUTHENTICADO,
        contratoDoctoObservacoes: item.contratoDoctoObservacoes,
      })),
    ],
  };
  return payload;
}

async function loadDataForm(data: ContratoApi): Promise<{
  formData: ContratoFormData;
  cnpjFaturamento: Partial<CnpjFaturamentoFormApi>[];
  enderecoFaturamento: Partial<ClienteEnderecoApi>[];
  documentos: ContratoLicitacaoDocumentoFormApi[];
  itens: ContratoItemFormData[];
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
      contratoLicitacaoData:
        data?.contratoLicitacao?.contratoLicitacaoData != null
          ? dayjs(data?.contratoLicitacao?.contratoLicitacaoData).format(
              "YYYY-MM-DD"
            )
          : null,
      contratoLicitacaoDataAlteracao:
        data?.contratoLicitacao?.contratoLicitacaoDataAlteracao != null
          ? dayjs(
              data?.contratoLicitacao?.contratoLicitacaoDataAlteracao
            ).format("YYYY-MM-DD")
          : null,
      contratoLicitacaoDataCancelamento:
        data?.contratoLicitacao?.contratoLicitacaoDataCancelamento != null
          ? dayjs(
              data?.contratoLicitacao?.contratoLicitacaoDataCancelamento
            ).format("YYYY-MM-DD")
          : null,
      acaoJudicial: data?.contratoLicitacao?.acaoJudicial ?? false,
      ataRecebida: data?.contratoLicitacao?.ataRecebida ?? false,
      multa: data?.contratoLicitacao?.multa ?? false,
      contratoLicitacaoId: data?.contratoLicitacao?.contratoLicitacaoId,
      clienteId,
      estabelecimentoId: {
        value: data?.contratoLicitacao?.estabelecimentoId,
        label: data?.contratoLicitacao?.estabelecimentoDescricao,
      },
      contratoLicitacaoSeq: data?.contratoLicitacao?.contratoLicitacaoSeq,
      modalidadeLicitacaoId: {
        label: data?.contratoLicitacao?.modalidadeLicitacaoDescricao,
        value: data?.contratoLicitacao?.modalidadeLicitacaoId,
      },
      contratoLicitacaoVigencia:
        data?.contratoLicitacao?.contratoLicitacaoVigencia != null
          ? dayjs(data?.contratoLicitacao?.contratoLicitacaoVigencia).format(
              "YYYY-MM-DD"
            )
          : null,
      contratoLicitacaoValidade:
        data?.contratoLicitacao?.contratoLicitacaoValidade,
      contratoLicitacaoPrazo: data?.contratoLicitacao?.contratoLicitacaoPrazo,
      contratoLicitacaoBancario:
        data?.contratoLicitacao?.contratoLicitacaoBancario,
      contratoLicitacaoDoctEfetivo:
        data?.contratoLicitacao?.contratoLicitacaoDoctEfetivo,
      contratoLicitacaoObservacoes:
        data?.contratoLicitacao?.contratoLicitacaoObservacoes ?? "",
      contratoLicitacaoDataEmissao:
        data?.contratoLicitacao?.contratoLicitacaoDataEmissao != null
          ? dayjs(data?.contratoLicitacao?.contratoLicitacaoDataEmissao).format(
              "YYYY-MM-DD"
            )
          : null,
      contratoStatusId: data?.contratoLicitacao?.contratoStatusId,
      contratoLicitacaoProcesso:
        data?.contratoLicitacao?.contratoLicitacaoProcesso,
      contratoLicitacaoDataEncerramento:
        data?.contratoLicitacao?.contratoLicitacaoDataEncerramento != null
          ? dayjs(
              data?.contratoLicitacao?.contratoLicitacaoDataEncerramento
            ).format("YYYY-MM-DD")
          : null,
      propostaIdOrigem: data?.contratoLicitacao?.propostaIdOrigem,
      contratoStatusDescricao: data?.contratoLicitacao?.contratoStatusDescricao,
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
    enderecoFaturamento: data.enderecos,
    documentos: [
      ...data.documentos.map((item) => ({
        contratoLicitacaoId: item.contratoLicitacaoId,
        clienteId: item.clienteId,
        estabelecimentoId: item.estabelecimentoId,
        contratoLicitacaoSeq: item.contratoLicitacaoSeq,
        contratoDoctoSeq: item.contratoDoctoSeq,
        contratoDoctoNomeArquivo: item.contratoDoctoNomeArquivo,
        contratoDoctoArquivo: item.contratoDoctoArquivo,
        contratoDoctoExtensao: item.contratoDoctoExtensao,
        contratoDoctoDataEmissao: item.contratoDoctoDataEmissao,
        usuarioId: item.usuarioId,
        contratoDoctoObservacoes: item.contratoDoctoObservacoes,

        // file?: File;
        // tipoDocumentoId?: string;
        // clienteDocumentoSeq?: number;
        // clienteIdERP?: string;
        // clienteDocumentoDataCadastro?: string;
        // clienteDocumentoValidade?: string;
        // clienteDocumentoNomeArquivo: string;
        // clienteDocumentoValido?: boolean;
        // clienteDocumentoObservacoes: string;
        // clienteDocumentoArquivo: string;
        // clienteDocumentoArquivoExtensao: string;
        // usuarioCadastrador?: string;
        // clienteDocumentoObrigatorio?: boolean;
        // tipoAcaoId?: number;
        // clienteDocumentoMensagemAcao?: string;
      })),
    ],
    itens: data.itens,
    // TEMOS QUE VER REMOÇÂO DE ITENS, ENDEREÇOS NA SEGUNDA!
  });
}

export const ContratoTypesUtils = {
  toApiFilter,
  toSaveApi,
  loadDataForm,
};
