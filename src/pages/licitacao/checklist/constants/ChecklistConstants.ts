export const ChecklistStatus = {
  inicial: {
    value: "ini",
    label: "Inicial",
  },
  solicitado: {
    value: "sol",
    label: "Solicitado",
  },
  liberado: {
    value: "lib",
    label: "Liberado",
  },
  proposta: {
    value: "pro",
    label: "Proposta",
  },
  suspenso: {
    value: "sus",
    label: "Suspenso",
  },
  negado: {
    value: "neg",
    label: "Negado",
  },
  naoParticipamos: {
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
  naoAplicavel: { label: "Não aplicável", value: 1 },
  porParticipacao: { label: "Por participação", value: 0 },
  anual:  { label: "Anual", value: 0 }
} as const;

export const NivelImportancia = {
  moderado: { label: "Moderado", value: 'Moderado' },
  alto: { label: "Alto", value: 'Alto' },
  muitoAlto:  { label: "Muito Alto", value: 'MuitoAlto' }
} as const;

export const DescontoCap = {
  sim: { label: "Sim", value: '1' },
  nao: { label: "Não", value: '0' }
} as const;

export const AcaoJudicial = {
  sim: { label: "Sim", value: '1' },
  nao: { label: "Não", value: '0' }
} as const;

export const MeEPP = {
  sim: { label: "Sim", value: '1' },
  nao: { label: "Não", value: '0' }
} as const;

export const Autorizado = {
  sim: { label: "Sim", value: '1' },
  nao: { label: "Não", value: '0' }
} as const;

export const Regime = {
  normal: { label: "REGIME NORMAL", value: 'REGIME NORMAL' },
  conv118: { label: "CONV 118", value: 'CONV 118' },
  isento: { label: "Isento", value: 'Isento' },
  reduzido: { label: "Reduzido", value: 'Reduzido' },
  outro: { label: "Outro", value: 'Outro' }
} as const;
