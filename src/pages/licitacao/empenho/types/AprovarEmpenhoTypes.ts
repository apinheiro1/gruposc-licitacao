export interface AprovarEmpenhoApiList {
  empenhoCodigoId: string;
  contratoLicitacaoId: string;
  clienteIdERP: number;
  clienteRazaoSocial: string;
  clienteEndereco: string;
  empenhoData: string;
  clienteTipoCredito: string;
  usuarioIdAprovacao: string;
  empenhoMotivoAprovacao: string;
  empenhoDataAprovacao: string;
  filtroPeriodoDe: string;
  filtroPeriodoAte: string;
  empenhoSituacao: string;
  itemDescricao: string;
  empenhoItemQtd: number;
  empenhoItemQtdeValor: number;
  estabelecimentoId: number;
  clienteId: number;
  itemId: number;
  tipoEnderecoId: number;
  fabricanteNome: string;
  representante: string;
  filtroPeriodo: string;
  usuarioPodeAprovarReprovar: boolean

  // adicionei pois não achei no obj original, validar com backend quando api estiver liberada
  empenhoDocumento: string;
  usuarioName: string;
  usuarioAprovadorName: string;
}

export interface EmpenhoDetalhado {
  clienteRazaoSocial: string;
  clienteIdERP: string;
  clienteTipoCredito: string;
  representanteNome: string;
  empenhoData: string; // ISO date string
  empenhoCodigoId: string;
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  contratoLicitacaoSeq: number;
  tipoPedidoId: string;
  clienteIdFaturamento: number;
  usuarioId: string;
  clienteEndereco: string;
  ufIdDestino: string;
  tipoEnderecoId: string;
  clienteEnderecoSeq: number;
  empenhoGradeSeq: number;
  empenhoItemQtd: number;
  empenhoItemQtdeValor: number;
  itemSaldoEmpenho: number;
  itemId: string;
  itemDescricao: string;
  itemRefrigerado: boolean;
  itemTipoCarga: string;
  familiaComercialId: string;
  familiaComercialDescricao: string;
  itemControlado: boolean;
  unidadeMedidaId: string;
  itemInfComplementar: string;
  fabricanteId: string;
  fabricanteNomeAbreviado: string;
  fabricanteNome: string;
  familiaMaterialDescricao: string;
  grupoEstoqueDescricao: string;
  grupoEstoqueId: string;
  familiaMaterialId: string;
  unidadeMedidaSigla: string;
  itemValorNegociado: number;
  empenhoItemValidado: boolean;
  usuarioIdAprovacao: string | null;
  empenhoMotivoAprovacao: string | null;
  empenhoDataAprovacao: string | null;
  ordemCompraNumero: string;
  ordemCompraData: string;
  ordemCompraUsuarioId: string;
  ordemCompraGerada: boolean;
  empenhoSituacao: string;
  aproFinUsuarioIdAprovacao: string;
  aproFinMotivoAprovacao: string;
  aproFinDataAprovacao: string;
  contratoLicitacaoData: string;
  itemSaldoContrato: number;
  quantidadeLiberada: number;
  vinculado: boolean;
  nfDevolucao: string;
  itemValorDescontoCAP: number;
  precoCompra: number;
  codIdentific: string;
  usuarioPodeAprovarReprovar: boolean;
}


export interface AprovarEmpenhoFilterForm {
  usuarioId?: string;
  mostrarHistoricoAprovacao: boolean;
  empenhoCodigoId?: string;
  contratoLicitacaoId?: string;
  clienteIdERP?: number;
  clienteRazaoSocial?: string;
  clienteEndereco?: string;
  empenhoData?: string;
  clienteTipoCredito?: string;
  usuarioIdAprovacao?: string;
  empenhoMotivoAprovacao?: string;
  empenhoDataAprovacao?: string;
  filtroPeriodoDe?: string;
  filtroPeriodoAte?: string;
  empenhoSituacao?: string[];
  itemDescricao?: string;
  empenhoItemQtd?: string;
  empenhoItemQtdeValor?: number;
  estabelecimentoId?: string;
  clienteId?: number;
  itemId?: string;
  tipoEnderecoId?: string;
  fabricanteNome?: string;
  representante?: string;
  filtroPeriodo?: string;
}
