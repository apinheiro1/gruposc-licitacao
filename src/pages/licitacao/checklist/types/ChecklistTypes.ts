import dayjs from "dayjs";
import {
  ChecklistFormData,
  ChecklistItemFormData,
} from "../form/ChecklistForm.Schema";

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
  responsConferenc1: string;
  responsConferenc2: string;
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
  modalidade?: {
    modalidadeLicitacaoId?: number;
    modalidadeLicitacaoDescricao?: string;
  }[];
  status?: string[];
  uf?: string[];
  respCaptacao?: string;
  respProcessos?: string;
  razaoSocial?: string;
  cnpj?: string;
  produto?: string;
  fabricante?: string;
  aplicarPaginacao?: boolean;
  pageNumber?: number;
  pageSize?: number;
}

export interface ChecklistFilterForm
  extends Omit<
    ChecklistGetParams,
    | "modalidade"
    | "status"
    | "uf"
    | "produto"
    | "fabricante"
    | "aplicarPaginacao"
    | "pageSize"
    | "pageNumber"
  > {
  modalidade: { label: string; value: number }[];
  status: { label: string; value: string }[];
  uf: { label: string; value: string }[];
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
    modalidade: cleaned.modalidade?.map?.((item) => ({
      modalidadeLicitacaoId: item.value,
      modalidadeLicitacaoDescricao: item.label,
    })),
    status: cleaned.status?.map?.((item) => item.value),
    uf: cleaned.uf?.map?.((item) => item.value),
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
    ClienteCNPJ: data.clienteCNPJ.clienteCNPJ,
    ClienteId: Number(data.clienteCNPJ.clienteId),
    Razao: data.clienteCNPJ.clienteRazaoSocial,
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
    DtAbertura: dayjs(data.dtAbertura).toISOString(),
    DtLimite: dayjs(data.dtLimite).toISOString(),
    DtCredenc: dayjs(data.dtCredenc).toISOString(),
    FormaEnvioId: String(data.formaEnvioId.value),
    CAP: data.cap.value,
    Processo: data.processo,
    Edital: data.edital,
    DtEnvioDoc: dayjs(data.dtEnvioDoc).toISOString(),
    Observacao: data.observacao,
    ResponsCaptacao: data.responsCaptacao,
    ResponsAutoriz: data.responsAutoriz.value,
    ResponsConferenc1: data.responsConferenc1,
    ResponsConferenc2: data.responsConferenc2,
    Status: data.status.value,
    CAPPorcent: data.capPorcent ?? 0,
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
        ItemRegistrado: item.itemRegistrado ?? 'n',
        Sequencia: item.sequencia,
        QtdUNDCXA: Number(item.qtdUNDCXA),
        QtdEdital: Number(item.qtdEdital),
        Desconto: item.desconto,
        Regime: item.regime,
        ValorMinLance: item.valorMinLance,
        Autorizado: item.autorizado,
        AcaoJuridica: item.acaoJuridica ?? 'n',
        DescontAcaoJurid: Number(item.descontAcaoJurid),
        DataRetornoLab: dayjs(item.dataRetornoLab).toISOString(),
        CapAplicado: item.capAplicado ? "s" : "n",
        ValorUnitDesc: item.valorUnitDesc,
        LicitLab: item.licitLab,
        FabricanteId: item.fabricanteId,
        ValorCompraCx: item.valorCompraCx,
        MeEpp: item.meEpp,
        DataSolicitacao: dayjs(item.dataSolicitacao).toISOString(),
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

export const ChecklistTypesUtils = {
  toApiFilter,
  toSaveApi,
};
