import { convertToNumber, zod as z } from "gruposc-ui";
const requiredFieldMessage = "Campo obrigatório";
const OptionSchema = z.object({
  label: z.union([z.string(), z.number()]),
  value: z.union([z.string(), z.number()]),
  disabled: z.boolean().optional(),
});

export const ChecklistGridItemSchema = z.object({
  sequencia: z.string(),
  licitLab: z.string(),
  descontAcaoJurid: z.union([z.string(), z.number()]),
  qtdUNDCXA: z.union([z.string(), z.number()]),
  qtdEdital: z.union([z.string(), z.number()]),
  meEpp: z.string(),
  dataSolicitacao: z.string().length(10),
  estabelecimentoId: z.string(),
  autorizado: z.string(),
  dataRetornoLab: z.string().length(10),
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
  statusProcesso: OptionSchema.nullable().refine((value) => value !== null, {
    message: requiredFieldMessage,
  }),
  orgaoAcaoJudicial: z.boolean(),
  orgaoTimbrado: z.boolean(),
  orgaoSignatario: z.string(),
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
  empresaDadosBancarios: z.string(),
  empresaObs: z.string(),
  dataCriacao: z.string(),
  dataProposta: z.string(),
  dataSessao: z.string(),
  dataRetomada: z.string(),
  dataAdjudicacao: z.string(),
  dataHomologacao: z.string(),
  dataLiberacaoContrato: z.string(),
  localEntrega: z.string(),
  vigenciaContrato: z.string(),
  validadeProposta: z.string(),
  prazoEntrega: z.string(),
  prazoPagamento: z.string(),
  frete: z.string(),
  responsCaptacao: z.string(),
  validadeProduto: z.string(),
  declaracoes: z.string(),
  portalPago: z.string(),
  pathArquivos: z.string(),

});

export type ChecklistNewItemFormData = z.infer<typeof ChecklistNewItemSchema>;
export type ChecklistItemFormData = z.infer<typeof ChecklistItemSchema>;
export type ChecklistFormData = z.infer<typeof ChecklistSchema>;
export type ChecklistProductItemData = z.infer<
  typeof ChecklistProductItemSchema
>;
