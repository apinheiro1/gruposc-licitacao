export const PropostaStatuslab = {
  pendente: {
    value: "Resultado Pendente",
    label: "Resultado Pendente",
  },
  lancado: {
    value: "Resultado Lançado",
    label: "Resultado Lançado",
  },
  naoSeAplica: {
    value: "Não Se Aplica",
    label: "Não Se Aplica",
  },
  inabilitado: {
    value: "Inabilitado",
    label: "Inabilitado",
  },
  aprovado: {
    value: "Resultado Aprovado",
    label: "Resultado Aprovado",
  },
  recusado: {
    value: "Resultado Recusado",
    label: "Resultado Recusado",
  },
  aceitaAposEmpenho: {
    value: "Aceita Após Empenho",
    label: "Aceita Após Empenho",
  },
  contratoPendente: {
    value: "Contrato Pendente",
    label: "Contrato Pendente",
  },
  contratoAprovacao: {
    value: "Contrato Aprovação",
    label: "Contrato Aprovação",
  },
  vigente: {
    value: "Vigente",
    label: "Vigente",
  },
} as const;
export const PropostaStatusItem = {
  cad: {
    value: "cad",
    label: "Cadastro Proposta",
  },
  ses: {
    value: "ses",
    label: "Em Sessão",
  },
  sus: {
    value: "sus",
    label: "Suspenso",
  },
  rev: {
    value: "rev",
    label: "Revogado",
  },
  fra: {
    value: "fra",
    label: "Fracassado",
  },
  gan: {
    value: "gan",
    label: "Ganho",
  },
  per: {
    value: "per",
    label: "Perdido",
  },
  dst: {
    value: "dst",
    label: "Deserto",
  },
  rec: {
    value: "rec",
    label: "Recurso",
  },
  npa: {
    value: "npa",
    label: "Não Participado",
  },
  npm: {
    value: "npm",
    label: "Não Participado - ME/EPP",
  },
  des: {
    value: "des",
    label: "Desclassificado",
  },
} as const;

export const PropostaStatusItemResultado = {
  gan: {
    value: "gan",
    label: "Ganho",
  },
  per: {
    value: "per",
    label: "Perdido",
  }
} as const;

export const PropostaStatus = {
  pen: {
    value: "pen",
    label: "A Cadastrar",
  },
  npa: {
    value: "npa",
    label: "Não Participado",
  },
  cad: {
    value: "cad",
    label: "Em Sessão - Perdido",
  },
  ses: {
    value: "ses",
    label: "Em Sessão",
  },
  pre: {
    value: "pre",
    label: "Pendente de Resultado",
  },
  sus: {
    value: "sus",
    label: "Suspenso",
  },
  aad: {
    value: "aad",
    label: "Aguardando Adjudicação",
  },
  adp: {
    value: "adp",
    label: "Adjudicado Parcial",
  },
  adj: {
    value: "adj",
    label: "Adjudicado",
  },
  aho: {
    value: "aho",
    label: "Aguardando Homologação",
  },
  hop: {
    value: "hop",
    label: "Homologado Parcial",
  },
  hom: {
    value: "hom",
    label: "Homologado",
  },
  pco: {
    value: "pco",
    label: "Pendente de Contrato",
  },
  rev: {
    value: "rev",
    label: "Revogado",
  },
  per: {
    value: "per",
    label: "Perdido",
  },
} as const;

export const ChecklistStatus = {
  ini: {
    value: "ini",
    label: "Inicial",
  },
  sol: {
    value: "sol",
    label: "Solicitado",
  },
  lib: {
    value: "lib",
    label: "Liberado",
  },
  pro: {
    value: "pro",
    label: "Proposta",
  },
  sus: {
    value: "sus",
    label: "Suspenso",
  },
  neg: {
    value: "neg",
    label: "Negado",
  },
  npa: {
    value: "npa",
    label: "Não Participamos",
  },
} as const;

export const PortalPago = {
  'Não Aplicável': { label: "Não aplicável", value: 'Não Aplicável' },
  'Por Participação': { label: "Por participação", value: 'Por Participação' },
  Anual: { label: "Anual", value: 'Anual' }
} as const;

export const NivelImportancia = {
  Moderado: { label: "Moderado", value: 'Moderado' },
  Alto: { label: "Alto", value: 'Alto' },
  MuitoAlto: { label: "Muito Alto", value: 'MuitoAlto' }
} as const;

export const DescontoCap = {
  s: { label: "Sim", value: 's' },
  n: { label: "Não", value: 'n' }
} as const;

export const AcaoJudicial = {
  s: { label: "Sim", value: 's' },
  n: { label: "Não", value: 'n' }
} as const;

export const MeEPP = {
  s: { label: "Sim", value: 's' },
  n: { label: "Não", value: 'n' }
} as const;

export const Autorizado = {
  s: { label: "Sim", value: 's' },
  n: { label: "Não", value: 'n' }
} as const;

export const Regime = {
  'REGIME NORMAL': { label: "REGIME NORMAL", value: 'REGIME NORMAL' },
  'CONV 118': { label: "CONV 118", value: 'CONV 118' },
  Isento: { label: "Isento", value: 'Isento' },
  Reduzido: { label: "Reduzido", value: 'Reduzido' },
  Outro: { label: "Outro", value: 'Outro' }
} as const;

export const AutorizadoGrid = {
  s: { label: "Sim", value: 's' },
  n: { label: "Não", value: 'n' },
  ag: { label: "Aguardando Credenc.", value: 'ag' },
} as const;
