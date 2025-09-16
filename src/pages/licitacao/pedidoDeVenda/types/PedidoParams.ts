export interface ClienteModel {
  clienteId: string;
  clienteCNPJ: string;
  clienteIdERP: string;
  clienteRazaoSocial: string;
  clienteGrupoComercialNome: string;
  representanteNome: string;
  clienteTipoCredito: string;
  canalVendaDescricao: string;
}
export interface EstabelecimentoModel {
  estabelecimentoId: string;
  estabelecimentoRazaoSocial: string;
  ufId: string;
}
export interface StatusModel {
  pedidoStatusId: string;
  pedidoStatusDescricao: string;
}
export interface AtendenteModel {
  usuarioId: string;
  usuarioNome: string;
}
export interface ItemModel{
  id: string;
  codigoSap: string;
  descricao: string;
}


export interface TipoEnderecoModel{}
export interface CondicaoPagamentoModel{}
export interface TipoPedidoModel{
  id: number;
  descricao: string;
  sigla: string;
  pedidoTriangular: boolean;
}

