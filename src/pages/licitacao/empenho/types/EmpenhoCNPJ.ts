export interface EmpenhoCNPJItem {
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  contratoLicitacaoSeq: number;
  representanteId: string;
  modalidadeLicitacaoId: number;
  contratoLicitacaoData: string;
  contratoLicitacaoVigencia: string;
  contratoLicitacaoValidade: string;
  contratoLicitacaoPrazo: number;
  contratoLicitacaoBancario: string;
  contratoLicitacaoDoctEfetivo: string;
  contratoStatusId: string;
  contratoLicitacaoProcesso: string;
  propostaIdOrigem: number;
  clienteCNPJ: string;
  clienteRazaoSocial: string;
  clienteIdERP: string;
  modalidadeLicitacaoDescricao: string;
  representanteNome: string;
  contratoStatusDescricao: string;
  acoes?: string;
  lojaFormatada: string;
}

