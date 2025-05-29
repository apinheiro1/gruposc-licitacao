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

export const EstadosBrasil = {
  ac: {
    value: "AC",
    label: "Acre",
  },
  al: {
    value: "AL",
    label: "Alagoas",
  },
  ap: {
    value: "AP",
    label: "Amapá",
  },
  am: {
    value: "AM",
    label: "Amazonas",
  },
  ba: {
    value: "BA",
    label: "Bahia",
  },
  ce: {
    value: "CE",
    label: "Ceará",
  },
  df: {
    value: "DF",
    label: "Distrito Federal",
  },
  es: {
    value: "ES",
    label: "Espírito Santo",
  },
  go: {
    value: "GO",
    label: "Goiás",
  },
  ma: {
    value: "MA",
    label: "Maranhão",
  },
  mt: {
    value: "MT",
    label: "Mato Grosso",
  },
  ms: {
    value: "MS",
    label: "Mato Grosso do Sul",
  },
  mg: {
    value: "MG",
    label: "Minas Gerais",
  },
  pa: {
    value: "PA",
    label: "Pará",
  },
  pb: {
    value: "PB",
    label: "Paraíba",
  },
  pr: {
    value: "PR",
    label: "Paraná",
  },
  pe: {
    value: "PE",
    label: "Pernambuco",
  },
  pi: {
    value: "PI",
    label: "Piauí",
  },
  rj: {
    value: "RJ",
    label: "Rio de Janeiro",
  },
  rn: {
    value: "RN",
    label: "Rio Grande do Norte",
  },
  rs: {
    value: "RS",
    label: "Rio Grande do Sul",
  },
  ro: {
    value: "RO",
    label: "Rondônia",
  },
  rr: {
    value: "RR",
    label: "Roraima",
  },
  sc: {
    value: "SC",
    label: "Santa Catarina",
  },
  sp: {
    value: "SP",
    label: "São Paulo",
  },
  se: {
    value: "SE",
    label: "Sergipe",
  },
  to: {
    value: "TO",
    label: "Tocantins",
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
