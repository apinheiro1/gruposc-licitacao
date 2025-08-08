import dayjs from "dayjs";
import {
  ChecklistFormData,
  ChecklistItemFormData,
} from "../form/PropostaForm.Schema";
import { ClienteApiList } from "./ClienteTypes";
import {
  PropostaStatus,
  DescontoCap,
  NivelImportancia,
  PortalPago,
} from "../constants/PropostaConstants";
import { SelectOptionType } from "gruposc-ui";

import { z } from "zod";

// Tipos genéricos
const OptionStringSchema = z.object({
  label: z.string(),
  value: z.string(),
});

const OptionNumberSchema = z.object({
  label: z.string(),
  value: z.number(),
});

// Reutilizáveis
const OptionStringArray = z.array(OptionStringSchema);
const OptionNumberArray = z.array(OptionNumberSchema);
const NullableOptionString = OptionStringSchema.nullable();

export const ChecklistFilterFormSchema = z.object({
  modalidade: OptionNumberArray,
  status: OptionStringArray,
  statusItens: OptionStringArray,
  statusProcesso: OptionStringArray,
  uf: OptionStringArray,
  produto: NullableOptionString,
  fabricante: NullableOptionString,
  analistasResponsaveis: OptionStringArray,
});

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

export interface ChecklistApiList {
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

export interface ChecklistGetParams {  
  
  propostaId?: string;
  checkListOrigem?: string;
  dataSessaoInicio?: string;
  dataSessaoFim?: string;  
  modalidadeId?: string[];
  orgaoRazaoSocial?: string;
  orgaoCnpj?: string;
  orgaoUF?: string[];
  edital?: string;
  processo?: string;
  itensId?: string[];
  fabricantes?: string[];
  statusItens?: string;
  analistasResponsaveis?: string;
  modalidade?: string;
  status?: string;
  statusProcesso?: string;
  uf?: string;  
  produto?: string;
  fabricante?: string;
  aplicarPaginacao?: boolean;
  pageNumber?: number;
  pageSize?: number;
  exportarComo?: string;
}

export interface ChecklistFilterForm
  extends Omit<
    ChecklistGetParams,
    | "modalidade"
    | "status"
    |"statusItens"
    |"statusProcesso"
    | "uf"
    | "produto"
    | "fabricante"
    |"analistasResponsaveis"
    | "aplicarPaginacao"
    | "pageSize"
    | "pageNumber"
  > {

  modalidade: { label: string; value: number }[];
  status: { label: string; value: string }[];  
  statusItens: { label: string; value: string }[];  
  statusProcesso: { label: string; value: string }[];  
  uf: { label: string; value: string }[];
  produto: { label: string; value: string } | null;
  fabricante: { label: string; value: string } | null;
  analistasResponsaveis: { label: string; value: string }[];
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
): ChecklistGetParams {
  const cleaned = cleanFilter(filter);
  let pagntion = {};

  if (pagination != null) {
    pagntion = { ...pagination, applyPagination: true };
  }

  return {
    ...cleaned,
    modalidade: cleaned.modalidade?.map?.((item) => item.value).join(','),
    status: cleaned.status?.map?.((item) => item.value).join(','),
    statusItens: cleaned.statusItens?.map?.((item) => item.value).join(','),
    statusProcesso: cleaned.statusProcesso?.map?.((item) => item.value).join(','),
    uf: cleaned.uf?.map?.((item) => item.value).join(','),
    produto: cleaned.produto?.value,
    fabricante: cleaned.fabricante?.value,
    analistasResponsaveis: cleaned.analistasResponsaveis?.map?.((item) => item.value).join(','),
    ...pagntion,
  };
}

function toSaveApi(
  data: ChecklistFormData,
  itens: ChecklistItemFormData[],
  valorTotal: number
) {
  let payload: any = {
    clienteCNPJ: data.clienteCNPJ.clienteCNPJ,
    clienteId: Number(data.clienteCNPJ.clienteId),
    razao: data.clienteCNPJ.clienteRazaoSocial,
    UF: data.clienteCNPJ.ufId,
    PrazoEntregaDias: Number(data.prazoEntregaDias),
    NivelImportanciaId: data.nivelImportanciaId.value,
    ModalidadeId: String(data.modalidadeId.value),
    ValorTotal: Number(valorTotal.toFixed(2)),
    ICMS: data.icms,
    TotalTitulo: Number(data.totalTitulo),
    TitulosAcima: Number(data.titulosAcima),
    Vigencia: data.vigencia,
    // TipoCliente: "",
    COD: data.cod,
    DtAbertura: data.dtAbertura,
    DtLimite: data.dtLimite,
    DtCredenc: data.dtCredenc,
    FormaEnvioId: String(data.formaEnvioId.value),
    CAP: data.cap.value,
    Processo: data.processo,
    Edital: data.edital,
    DtEnvioDoc: data.dtEnvioDoc,
    Observacao: data.observacao,
    ResponsCaptacao: data.responsCaptacao,
    ResponsAutoriz: data.responsAutoriz.value,
    ResponsConferenc1: data.responsConferenc1,
    ResponsConferenc2: data.responsConferenc2,
    Status: data.status.value,
    CAPPorcent: Number(data.capPorcent) ?? 0,
    // "ObsSupervisor": null,
    ValidadeExigida: data.validadeExigida,
    PortalPago: data.portalPago.value,
    PathArquivos: data.pathArquivos,
    Itens: itens.map((item) => {
      let payloadItem: any = {
        ItemId: item.itemId,
        ItemNome: item.itemNome,
        Laboratorio: item.laboratorio,
        ValorUnitario: item.valorUnitario,
        ValorTotal: Number(Number(item.valorTotal).toFixed(2)),
        // estabelecimentoId: item.estabelecimentoId,
        EstabelecimentoId: item.estabelecimentoId,
        ItemRegistrado: item.itemRegistrado ?? "n",
        Sequencia: item.sequencia,
        QtdUNDCXA: Number(item.qtdUNDCXA),
        QtdEdital: Number(item.qtdEdital),
        Desconto: item.desconto,
        Regime: item.regime,
        ValorMinLance: item.valorMinLance,
        Autorizado: item.autorizado,
        AcaoJuridica: item.acaoJuridica ? "s" : "n",
        DescontAcaoJurid: Number(item.descontAcaoJurid),
        DataRetornoLab: item.dataRetornoLab,
        CapAplicado: item.capAplicado ? "s" : "n",
        ValorUnitDesc: item.valorUnitDesc,
        LicitLab: item.licitLab,
        FabricanteId: item.fabricanteId,
        ValorCompraCx: item.valorCompraCx,
        MeEpp: item.meEpp,
        DataSolicitacao: item.dataSolicitacao,
        CodigoSap: item.codigoSap ?? null,
      };

      if (item.checkListId != null) {
        payloadItem = { ...payloadItem, CheckListId: item.checkListId };
      }

      if (item.itemLicitacaoId != null) {
        payloadItem = { ...payloadItem, ItemLicitacaoId: item.itemLicitacaoId };
      }

      return payloadItem;
    }),
  };

  if (data.checkListId != null) {
    payload = {
      ...payload,
      checkListId: data.checkListId,
    };
  }

  return payload;
}

function loadDataForm(
  checklistData: ChecklistGetApi,
  dataCnpj: ClienteApiList[],
  formasEnvio: SelectOptionType[],
  modalidades: SelectOptionType[],
  responsaveis: SelectOptionType[]
) {
  let clieCnpj: {
    clienteCNPJ: string;
    clienteId: string;
    clienteIdERP: string;
    clienteIdSap: string;
    clienteRazaoSocial: string;
    ufId: string;
  } | null = dataCnpj?.[0] ?? null;

  if (clieCnpj == null) {
    clieCnpj = {
      clienteCNPJ: checklistData.clienteCNPJ,
      clienteId: String(checklistData.clienteId),
      clienteIdERP: "",
      clienteIdSap: "",
      clienteRazaoSocial: checklistData.razao,
      ufId: checklistData.uf,
    };
  }

  const formData = {
    ...checklistData,
    cap: DescontoCap[checklistData.cap] ?? null,
    capPorcent: String(checklistData.capPorcent),
    clienteCNPJ: clieCnpj,
    clienteIdSap: clieCnpj.clienteIdSap,
    formaEnvioId:
      formasEnvio.find(
        (item) => String(item.value) === String(checklistData.formaEnvioId)
      ) ?? null,
    icms: checklistData.icms,
    modalidadeId:
      modalidades.find(
        (item) => String(item.value) === String(checklistData.modalidadeId)
      ) ?? null,
    nivelImportanciaId:
      NivelImportancia[checklistData.nivelImportanciaId] ?? null,
    portalPago: PortalPago[checklistData.portalPago] ?? null,
    prazoEntregaDias: String(checklistData.prazoEntregaDias),
    responsAutoriz:
      responsaveis.find(
        (item) => String(item.value) === String(checklistData.responsAutoriz)
      ) ?? null,
    status: PropostaStatus[checklistData.status] ?? null,
    totalTitulo: String(checklistData.totalTitulo),
    titulosAcima: Number(checklistData.titulosAcima),

    
    clienteId: clieCnpj.clienteId, 
    observacao: checklistData.observacao ?? "",
    pathArquivos: checklistData.pathArquivos ?? "",
  
    razao: clieCnpj.clienteRazaoSocial,
    uf: clieCnpj.ufId,
  };

  const prdItens: ChecklistItemFormData[] = checklistData.itens.map((item) => ({
    desconto: String(item.desconto),
    itemId: item.itemId,
    itemNome: item.itemNome,
    capAplicado: item.capAplicado === "s", // boolean ou s n
    codigoSap: item.codigoSap,
    fabricanteId: item.fabricanteId,
    laboratorio: item.laboratorio,
    valorCompraCx: item.valorCompraCx,
    valorUnitDesc: item.valorUnitDesc,
    valorUnitario: item.valorUnitario,
    itemRegistrado: item.itemRegistrado,
    meEpp: item.meEpp,
    autorizado: item.autorizado,
    acaoJuridica: item.acaoJuridica === "s",
    licitLab: item.licitLab,
    valorTotal: item.valorTotal,
    regime: item.regime,

    checkListId: item.checkListId,
    dataRetornoLab: dayjs(item.dataRetornoLab).format("YYYY-MM-DD"),

    dataSolicitacao: dayjs(item.dataSolicitacao).format("YYYY-MM-DD"),
    descontAcaoJurid: Number(item.descontAcaoJurid),
    estabelecimentoId: item.estabelecimentoId,
    itemLicitacaoId: item.itemLicitacaoId,
    qtdEdital: Number(item.qtdEdital),
    qtdUNDCXA: Number(item.qtdUNDCXA),
    sequencia: item.sequencia,
    valorMinLance: item.valorMinLance,
  }));

  return { formData, prdItens };
}

export const ChecklistTypesUtils = {
  toApiFilter,
  toSaveApi,
  loadDataForm,
};
