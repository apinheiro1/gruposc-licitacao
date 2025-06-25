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
