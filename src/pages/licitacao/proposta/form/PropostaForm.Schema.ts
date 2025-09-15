import { convertToNumber, zod as z } from "gruposc-ui";
import { PropostaStatus } from '../constants/PropostaConstants';
const requiredFieldMessage = "Campo obrigatório";
const OptionSchema = z.object({
  label: z.union([z.string(), z.number()]),
  value: z.union([z.string(), z.number()]),
  disabled: z.boolean().optional(),
});

export const ChecklistGridItemSchema = z.object({
  propostaId: z.number(),
  sequencia: z.number(),
  sequencEdital: z.string(),
  itemId: z.string(),
  itemNome: z.string(),
  itemRegistrado: z.boolean().optional(),
  principioAtivo: z.string(),
  ean: z.string(),
  rms: z.string(),
  codGGREM: z.string(),
  validade: z.string(),
  procedencia: z.string(),
  fabricante: z.string(),
  unidade: z.string(),
  qtdePorEmbalagem: z.number(),
  qtdeEdital: z.number(),
  valorUnitOfertado: z.number(),
  valorTotalItem: z.number(),
  statusItem: z.string(),
  resultado: z.string(),
  valorInicial: z.number().optional(),
  valorFinal: z.number().optional(),
  licitLab: z.string(),
  statusLab: z.string(),
  precoUnitMinimo: z.number().optional(),
});

export const ListChecklistGridItemSchema = z.array(ChecklistGridItemSchema);


export const ChecklistNewItemSchema = z.object({
  itemNome: z.string(),
  laboratorio: OptionSchema,
  valorUnitario: z.number(),
  regime: OptionSchema,
});

export const ChecklistItemSchema = z.object({

  propostaId: z.number(),
  sequencia: z.number(),
  sequencEdital: z.string(),
  itemId: z.string(),
  itemNome: z.string(),
  itemRegistrado: z.boolean(),
  principioAtivo: z.string(),
  ean: z.string(),
  rms: z.string(),
  codGGREM: z.string(),
  validade: z.string(),
  procedencia: z.string(),
  fabricante: z.string(),
  unidade: z.string(),
  qtdePorEmbalagem: z.number(),
  qtdeEdital: z.number(),
  valorUnitOfertado: z.number(),
  valorTotalItem: z.number(),
  statusItem: z.string(),
  resultado: z.string(),
  valorInicial: z.number(),
  valorFinal: z.number(),
  licitLab: z.string(),
  statusLab: z.string(),
  precoUnitMinimo: z.number(),



});

export const ChecklistProductItemSchema = z.object({
  item: z.object({
    itemId: z.string(),
    itemDescricao: z.string(),
    fabricanteNomeAbreviado: z.string(),
    familiaComercialDescricao: z.string(),
  }),
});

export const ChecklistSchema = z.object({
  propostaId: z.number().optional(),
  orgaoRazaoSocial: z.string(),
  orgaoCnpj: z.string(),
  orgaoUf: z.string(),
  orgaoIcms: z.number(),
  orgaoModalidadeId: OptionSchema.nullable().refine((value) => value !== null, {
    message: requiredFieldMessage,
  }),
  checklistOrigem: z.number().optional(),
  ksClienteId: z.number().optional(),
  statusProcesso: OptionSchema.optional(),
  analistaResponsavel: OptionSchema.optional().nullable(),
  orgaoAcaoJudicial: z.boolean(),
  orgaoTimbrado: z.boolean(),
  orgaoSignatario: OptionSchema.optional().nullable(),
  edital: z.string(),
  processo: z.string(),
  estabelecimentoId: z.string(),
  empresaCnpj: z.string(),
  empresaIe: z.string(),
  empresaRazaoSocial: z.string(),
  empresaUF: z.string(),
  empresaTelefone: z.string(),
  empresaEmail: z.string(),
  empresaEndereco: z.string(),
  empresaDadosBancarios: OptionSchema.optional().nullable(),
  empresaObs: z.string(),
  dataCriacao: z.string(),
  dataProposta: z.string(),
  dataSessao: z.string(),
  dataRetomada: z.string().nullable(),
  dataAdjudicacao: z.string().nullable(),
  dataHomologacao: z.string().nullable(),
  dataLiberacaoContrato: z.string().nullable(),
  localEntrega: z.string(),
  vigenciaContrato: z.string(),
  validadeProposta: z.string(),
  prazoEntrega: z.string(),
  prazoPagamento: z.string(),
  frete: z.string(),
  responsCaptacao: z.string(),
  validadeProduto: z.string(),
  declaracoes: z.string(),
  portalPago: z.string().nullable(),
  pathArquivos: z.string().nullable(),

});


type StatusType = keyof typeof PropostaStatus;

const CAMPOS_INICIAIS = [
  "validadeProduto", "pathArquivos", "orgaoSignatario", "responsCaptacao",
  "empresaIe", "empresaDadosBancarios", "empresaObs", "orgaoAcaoJudicial",
  "orgaoTimbrado", "empresaTelefone", "empresaEmail", "empresaEndereco",
  "dataProposta", "dataRetomada", "dataAdjudicacao", "dataHomologacao",
  "dataLiberacaoContrato", "localEntrega", "vigenciaContrato",
  "validadeProposta", "prazoEntrega", "prazoPagamento", "declaracoes", "frete", "orgaoSignatario", "analistaResponsavel"
];

const CAMPOS_FINAIS = ["declaracoes", "pathArquivos", "empresaObs"];


export const camposPorStatus: Partial<Record<StatusType, string[]>> = {
  pen: CAMPOS_INICIAIS,
  npa: CAMPOS_INICIAIS,
  cad: CAMPOS_INICIAIS,
  ses: CAMPOS_INICIAIS,
  pre: CAMPOS_INICIAIS,
  sus: CAMPOS_FINAIS,
  aad: CAMPOS_FINAIS,
  adp: CAMPOS_FINAIS,
  adj: CAMPOS_FINAIS,
  hop: CAMPOS_FINAIS,
  hom: CAMPOS_FINAIS,
  pco: CAMPOS_FINAIS,
  rev: CAMPOS_FINAIS,
};

export function getCamposLiberados(status?: string | number): string[] {
  if (!status || typeof status !== "string") return [];
  return camposPorStatus[status as keyof typeof camposPorStatus] ?? [];
}

export type ChecklistNewItemFormData = z.infer<typeof ChecklistNewItemSchema>;
export type ChecklistItemFormData = z.infer<typeof ChecklistItemSchema>;
export type ChecklistFormData = z.infer<typeof ChecklistSchema>;
export type ChecklistProductItemData = z.infer<
  typeof ChecklistProductItemSchema
>;
