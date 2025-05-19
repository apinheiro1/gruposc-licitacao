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
  obsSupervisor: string | null;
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
    pagntion = { ...pagination, applyPagination: true};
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

export const ChecklistTypesUtils = {
  toApiFilter,
};
