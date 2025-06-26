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

export interface EmpenhoItemAprovarPayload {
    itens: EmpenhoItemAprovar[];
    novoStatus: string;
    usuarioId: string;
    motivo: string;
  }

  export interface AprovarEmpenhoFilterForm {
    mostrarHistoricoAprovacao: boolean;
    filtroPeriodoInicio: string;
    filtroPeriodoFim: string;
    clienteIdERP: string;
    empenhoSituacao: string[];
    clienteRazaoSocial: string;
    filiais: { label: string; value: string } | null;
    fabricanteNome: { label: string; value: number } | null;
    contratoLicitacaoId: string;
    representante: { label: string; value: number } | null;
    empenhoCodigoId: string;
  }

  export const aprovarEmepnhoDefaultFilters: AprovarEmpenhoFilterForm = {
    mostrarHistoricoAprovacao: false,
    filtroPeriodoInicio: "",
    filtroPeriodoFim: "",
    clienteIdERP: "",
    empenhoSituacao: [],
    clienteRazaoSocial: "",
    filiais: null,
    fabricanteNome: null,
    contratoLicitacaoId: "",
    representante: null,
    empenhoCodigoId: "",
  };
