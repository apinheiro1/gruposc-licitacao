export const ChecklistStatus = {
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

export const PortalPago = {
  'Não Aplicável': { label: "Não aplicável", value: 'Não Aplicável'},
  'Por Participação': { label: "Por participação", value: 'Por Participação' },
  Anual:  { label: "Anual", value: 'Anual' }
} as const;

export const NivelImportancia = {
  Moderado: { label: "Moderado", value: 'Moderado' },
  Alto: { label: "Alto", value: 'Alto' },
  MuitoAlto:  { label: "Muito Alto", value: 'MuitoAlto' }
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
