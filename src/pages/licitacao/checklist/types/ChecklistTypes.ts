import dayjs from "dayjs";
import {
  ChecklistFormData,
  ChecklistItemFormData,
} from "../form/ChecklistForm.Schema";
import { ClienteApiList } from "./ClienteTypes";
import {
  ChecklistStatus,
  DescontoCap,
  NivelImportancia,
  PortalPago,
} from "../constants/ChecklistConstants";
import { SelectOptionType } from "gruposc-ui";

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
  responsConferenc1: string | null;
  responsConferenc2: string | null;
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
  configId: any;
  checkListId: number;
  clienteCNPJ: string;
  clienteId: number;
  razao: string;
  icms: number;
  totalTitulo: number;
  titulosAcima: number;
  uf: string;
  vigencia: string;
  tipoCliente: string;
  cod: string;
  dtAbertura: string;
  dtLimite: string;
  prazoEntregaDias: number;
  dtCredenc: string;
  formaEnvioId: string;
  nivelImportanciaId: string;
  modalidadeId: string;
  cap: string;
  processo: string;
  edital: string;
  dtEnvioDoc: string;
  observacao: string;
  responsCaptacao: string;
  responsAutoriz: string;
  responsConferenc1: string | null;
  responsConferenc2: string | null;
  status: string;
  capPorcent: number;
  validadeExigida: string;
  valorTotal: number;
  dataCriacao: string;
  portalPago: string;
}

export interface ChecklistGetParams {
  checkListId?: string;
  dataCriacaoDe?: string;
  dataCriacaoAte?: string;
  dataAberturaDe?: string;
  dataAberturaAte?: string;
  edital?: string;
  modalidades?: string;
  status?: string;
  ufs?: string;
  respCaptacao?: string;
  respProcessos?: string;
  razaoSocial?: string;
  cnpj?: string;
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
    | "modalidades"
    | "status"
    | "ufs"
    | "produto"
    | "fabricante"
    | "aplicarPaginacao"
    | "pageSize"
    | "pageNumber"
  > {
  modalidades: { label: string; value: number }[];
  status: { label: string; value: string }[];
  ufs: { label: string; value: string }[];
  produto: { label: string; value: string } | null;
  fabricante: { label: string; value: string } | null;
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
    modalidades: cleaned.modalidades?.map?.((item) => item.value).join(","),
    status: cleaned.status?.map?.((item) => item.value).join(","),
    ufs: cleaned.ufs?.map?.((item) => item.value).join(","),
    produto: cleaned.produto?.value,
    fabricante: cleaned.fabricante?.value,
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
    NivelImportanciaId: data.nivelImportanciaId?.value ?? null,
    ModalidadeId: data.modalidadeId?.value != null ? String(data.modalidadeId.value) : null,
    ValorTotal: Number(valorTotal.toFixed(2)),
    ICMS: data.icms,
    TotalTitulo: Number(data.totalTitulo),
    TitulosAcima: Number(data.titulosAcima),
    Vigencia: data.vigencia,
    COD: data.cod,
    DtAbertura: dayjs(data.dtAbertura).isValid() ? data.dtAbertura : null,
    DtLimite: dayjs(data.dtLimite).isValid() ? data.dtLimite : null,
    DtCredenc: dayjs(data.dtCredenc).isValid() ? data.dtCredenc : null,
    FormaEnvioId:
      data.formaEnvioId?.value != null
        ? String(data.formaEnvioId?.value)
        : null,
    CAP: data.cap?.value ?? null,
    Processo: data.processo,
    Edital: data.edital,
    DtEnvioDoc: dayjs(data.dtEnvioDoc).isValid() ? data.dtEnvioDoc : null,
    Observacao: data.observacao,
    ResponsCaptacao: data.responsCaptacao,
    ResponsAutoriz: data.responsAutoriz?.value ?? null,
    ResponsConferenc1: data.responsConferenc1,
    ResponsConferenc2: data.responsConferenc2,
    Status: data.status?.value ?? null,
    CAPPorcent: Number(data.capPorcent) ?? 0,
    ValidadeExigida: data.validadeExigida,
    PortalPago: data.portalPago?.value ?? null,
    PathArquivos: data.pathArquivos,
    Itens: itens.map((item) => {
      let payloadItem: any = {
        ItemId: item.itemId,
        ItemNome: item.itemNome,
        Laboratorio: item.laboratorio,
        ValorUnitario: item.valorUnitario,
        ValorTotal: Number(Number(item.valorTotal).toFixed(2)),
        EstabelecimentoId: item.estabelecimentoId,
        ItemRegistrado: item.itemRegistrado ?? "n",
        Sequencia: item.sequencia,
        QtdUNDCXA: Number(item.qtdUNDCXA),
        QtdEdital: Number(item.qtdEdital),
        Desconto: Number(item.desconto) ? item.desconto : null,
        Regime: item.regime,
        ValorMinLance: item.valorMinLance,
        Autorizado: item.autorizado,
        AcaoJuridica: item.acaoJuridica ? "s" : "n",
        DescontAcaoJurid: Number(item.descontAcaoJurid),
        DataRetornoLab: dayjs(item.dataRetornoLab).isValid()
          ? item.dataRetornoLab
          : null,
        CapAplicado: item.capAplicado ? "s" : "n",
        ValorUnitDesc: item.valorUnitDesc,
        LicitLab: item.licitLab?.length > 0 ? item.licitLab : null,
        FabricanteId: item.fabricanteId,
        ValorCompraCx: item.valorCompraCx,
        MeEpp: item.meEpp,
        DataSolicitacao: dayjs(item.dataSolicitacao).isValid()
          ? item.dataSolicitacao
          : null,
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
  let clieCnpj: Partial<ClienteApiList> = {
    clienteCNPJ: dataCnpj?.[0]?.clienteCNPJ ?? checklistData.clienteCNPJ,
    clienteId: dataCnpj?.[0]?.clienteId ?? String(checklistData.clienteId),
    clienteIdERP: dataCnpj?.[0]?.clienteIdERP ?? "",
    clienteIdSap: dataCnpj?.[0]?.clienteIdSap ?? "",
    clienteRazaoSocial:
      dataCnpj?.[0]?.clienteRazaoSocial ?? checklistData.razao,
    ufId: dataCnpj?.[0]?.ufId ?? checklistData.uf,
    totalTitulo: dataCnpj?.[0]?.totalTitulo ?? checklistData.totalTitulo ?? 0,
  };

  const formData = {
    ...checklistData,
    cap: DescontoCap[checklistData.cap] ?? null,
    capPorcent: Number(checklistData.capPorcent),
    clienteCNPJ: clieCnpj,
    clienteIdSap: clieCnpj.clienteIdSap,
    formaEnvioId:
      formasEnvio.find(
        (item) => String(item.value) === String(checklistData.formaEnvioId)
      ) ?? undefined,
    icms: checklistData.icms,
    modalidadeId:
      modalidades.find(
        (item) => String(item.value) === String(checklistData.modalidadeId)
      ) ?? undefined,
    nivelImportanciaId:
      NivelImportancia[checklistData.nivelImportanciaId] ?? undefined,
    portalPago: PortalPago[checklistData.portalPago] ?? undefined,
    prazoEntregaDias: String(checklistData.prazoEntregaDias),
    responsAutoriz:
      responsaveis.find(
        (item) => String(item.value) === String(checklistData.responsAutoriz)
      ) ?? undefined,
    status: ChecklistStatus[checklistData.status] ?? undefined,
    totalTitulo: Number(checklistData.totalTitulo),
    titulosAcima: Number(checklistData.titulosAcima),

    clienteId: clieCnpj.clienteId,
    dtEnvioDoc:
      checklistData.dtEnvioDoc != null && checklistData.dtEnvioDoc != ""
        ? dayjs(checklistData.dtEnvioDoc).format("YYYY-MM-DD")
        : "",
    dtCredenc:
      checklistData.dtCredenc != null && checklistData.dtCredenc != ""
        ? dayjs(checklistData.dtCredenc).format("YYYY-MM-DD")
        : "",
    observacao: checklistData.observacao ?? "",
    pathArquivos: checklistData.pathArquivos ?? "",
    razao: clieCnpj.clienteRazaoSocial,
    uf: clieCnpj.ufId,
  };

  const prdItens: ChecklistItemFormData[] = checklistData.itens.map((item) => ({
    desconto: item.desconto != null ? String(item.desconto) : null,
    itemId: item.itemId,
    itemNome: item.itemNome,
    capAplicado: item.capAplicado === "s",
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
