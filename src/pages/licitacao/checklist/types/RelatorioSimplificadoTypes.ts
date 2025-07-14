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

export interface RelatorioSimplificadoApiExcelSimplificado {
  checkListId?: string;
  dataCriacaoDe?: string;
  dataCriacaoAte?: string;
  dataAberturaDe?: string;
  dataAberturaAte?: string;
  edital?: string;
  modalidade?: Modalidade[];
  status?: string[];
  uf?: string[];
  respCaptacao?: string;
  respProcessos?: string;
  razaoSocial?: string;
  cnpj?: string;
  produto?: string;
  fabricante?: string;
  lastDate?: string;
  lastId?: number;
  exportarComo?: string;
}
