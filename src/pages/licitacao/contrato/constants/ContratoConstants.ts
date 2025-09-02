export const StatusLab = {
  ini: {
    value: "ini",
    label: "Resultado Pendente",
  },
  sol: {
    value: "sol",
    label: "Resultado Lançado",
  },
  lib: {
    value: "lib",
    label: "Não Se Aplica",
  },
  pro: {
    value: "pro",
    label: "Inabilitado",
  },
  sus: {
    value: "sus",
    label: "Resultado Aprovado",
  },
  neg: {
    value: "neg",
    label: "Resultado Recusado",
  },
  npa: {
    value: "npa",
    label: "Aceita Após Empenho",
  },
  npa1: {
    value: "npa",
    label: "Contrato Pendente",
  },
  npa2: {
    value: "npa",
    label: "Contrato Aprovação",
  },
  npa3: {
    value: "npa",
    label: "Vigente",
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
