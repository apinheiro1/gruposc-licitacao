type ProcessoParams = {
  contratoLicitacaoId: string;
  clienteId: number;
  estabelecimentoId: string;
  contratoLicitacaoSeq: number;
};

export interface ProcessoAnexoProps {
  open: boolean;
  onClose: () => void;
  params?: ProcessoParams | null;
}

export type Row = {
  contratoLicitacaoId?: string;
  clienteId?: number;
  estabelecimentoId?: string;
  contratoLicitacaoSeq?: number;
  contratoDoctoSeq?: number;
  contratoDoctoNomeArquivo?: string;
  contratoDoctoExtensao?: string;
  contratoDoctoDataEmissao?: string;
  usuarioId?: string;
  contratoDoctoObservacoes?: string;
  contratoDoctoArquivo?: string | null; 
};