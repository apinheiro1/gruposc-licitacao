export interface EmpenhosContratoItemApiList {
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  itemId: string;
  fabricanteId: string;
  itemQuantidade: number;
  itemValorNegociado: number;
  itemPrecoFabrica: number;
  itemValorDesconto: number;
  itemValorDescontoCAP: number;
  contratoLicitacaoSeq: number;
  licitLab: string | null;
  statusLab: string | null;
  sequencEdital: string | null;
  itemDescricao: string;
  itemRefrigerado: boolean;
  itemControlado: boolean;
  fabricanteNome: string;
  vinculado: boolean;
  gravado: boolean;
  itemSaldoContrato: number;
  itemQuantidadeFaturada: number;
  itemQuantidadeVinculada: number;
  precoCompra: number;
  notaFiscalDevolucao?: string;
  previsaoEntrega?: string;
  actions?: string
}
