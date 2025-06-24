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

  // adicionei pois não achei no obj original, validar com backend quando api estiver liberada
  empenhoDocumento: string;
  usuarioName: string;
  usuarioAprovadorName: string;
}

export interface AprovarEmpenhoFilterForm {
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
