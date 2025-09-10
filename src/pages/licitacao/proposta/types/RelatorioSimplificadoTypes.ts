interface Modalidade {
  modalidadeLicitacaoId?: number;
  modalidadeLicitacaoDescricao?: string;
}

export interface RelatorioSimplificadoItem {
  codigo: string;
  status: string;
  cliente: string;
  uf: string;
  codEdital: string;
  modalidade: string;
  dataAbertura: string;
  responsavel: string;
  responsavelProcesso: string;
}
