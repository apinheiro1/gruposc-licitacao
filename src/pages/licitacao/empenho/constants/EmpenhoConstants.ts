export const EmpenhoStatus = {
  Cadastrado: { label: "Cadastrado", value: "Cadastrado" },
  Cancelado: { label: "Cancelado", value: "Cancelado" },
  EmAndamento: { label: "Em andamento", value: "EmAndamento" },
  Encerrado: { label: "Encerrado", value: "Encerrado" },
  Reprovado: { label: "Reprovado", value: "Reprovado" },
  Supervisor: { label: "Supervisor", value: "Supervisor" },
} as const;

export const FinanceiroStatus = {
  AGUARDANDOAPROVACAO: {
    label: "Aguardando Aprovação",
    value: "AGUARDANDOAPROVACAO",
  },
  APROVADO: { label: "Aprovado", value: "APROVADO" },
  REPROVADO: { label: "Reprovado", value: "REPROVADO" },
  PENDENTE: { label: "Pendente", value: "PENDENTE" },
} as const;
