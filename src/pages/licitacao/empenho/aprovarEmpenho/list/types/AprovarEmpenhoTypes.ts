export interface EmpenhoItemAprovar {
  empenhoCodigoId: string;
  contratoLicitacaoId: string;
  contratoLicitacaoSeq: number;
  clienteId: number;
  clienteIdFaturamento: number;
  estabelecimentoId: string;
  tipoPedidoId: string;
  itemId: string;
  tipoEnderecoId: string;
  empenhoGradeSeq: number;
}

export interface EmpenhoDocumento {
  contratoLicitacaoId: string;
  empenhoCodigoId: string;
  clienteId: number;
  estabelecimentoId: string;
  contratoLicitacaoSeq: number;
  tipoPedidoId: string;
  clienteIdFaturamento: number;
  empenhoDoctoNomeArquivo: string;
  empenhoDoctoArquivo: string;
  empenhoDoctoExtensao: string;
  empenhoDoctoDataInclusao: string;
  usuarioId: string;
  empenhoDoctObservacoes: string;
}

export interface EmpenhoItemAprovarPayload {
  item: EmpenhoItemAprovar;
  novoStatus: string;
  usuarioId: string;
  motivo: string;
  documentos: EmpenhoDocumento[];
}

export interface AprovarEmpenhoFilterForm {
  mostrarHistoricoAprovacao: boolean;
  filtroPeriodoInicio: string;
  filtroPeriodoFim: string;
  clienteIdERP: string;
  empenhoSituacao: string;
  clienteRazaoSocial: string;
  filiais: { label: string; value: string } | null;
  fabricanteNome: { fabricanteId: string; fabricanteNome: string } | null;
  contratoLicitacaoId: string;
  representante: { representanteId: string; representanteNome: string } | null;
  empenhoCodigoId: string;
}

export const aprovarEmepnhoDefaultFilters: AprovarEmpenhoFilterForm = {
  mostrarHistoricoAprovacao: false,
  filtroPeriodoInicio: "",
  filtroPeriodoFim: "",
  clienteIdERP: "",
  empenhoSituacao: null,
  clienteRazaoSocial: "",
  filiais: {
    label: "",
    value: "",
  },
  fabricanteNome: {
    fabricanteId: "",
    fabricanteNome: "",
  },
  contratoLicitacaoId: "",
  representante: {
    representanteId: "",
    representanteNome: "",
  },
  empenhoCodigoId: "",
};

export function prepareAprovarEmpenhoApiFilters(
  filters: AprovarEmpenhoFilterForm
) {
  return {
    contratoLicitacaoId: filters.contratoLicitacaoId,
    empenhoCodigoId: filters.empenhoCodigoId,
    clienteRazaoSocial: filters.clienteRazaoSocial,
    clienteIdERP: filters.clienteIdERP,
    estabelecimentoId: filters.filiais?.value,
    empenhoSituacao: filters.empenhoSituacao,
    fabricanteNome: filters.fabricanteNome?.fabricanteNome,
    representante: filters.representante?.representanteNome,
    filtroPeriodoInicio: filters.filtroPeriodoInicio,
    filtroPeriodoFim: filters.filtroPeriodoFim,
  };
}
