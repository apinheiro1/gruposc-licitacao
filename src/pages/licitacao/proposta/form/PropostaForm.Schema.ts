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
  itemLicitacaoId: z.number(),
  checkListId: z.number(),
  itemNome: z.string(),
  laboratorio: z.string(),
  valorUnitario: z.number(),
  valorTotal: z.number(),
  estabelecimentoId: z.string().nullable(),
  itemRegistrado: z.string(),
  itemId: z.string(),
  qtdUNDCXA: z.number(),
  qtdEdital: z.number(),
  desconto: z.string(),
  regime: z.string(),
  valorMinLance: z.number(),
  autorizado: z.string().nullable(),
  acaoJuridica: z.boolean(),
  descontAcaoJurid: z.number(),
  dataRetornoLab: z.string(),
  capAplicado: z.boolean(),
  valorUnitDesc: z.number(),
  licitLab: z.string(),
  fabricanteId: z.string(),
  fabricanteName: z.string(),
  valorCompraCx: z.number(),
  meEpp: z.string().nullable(),
  dataSolicitacao: z.string(),
  codigoSap: z.string(),
  propostaId: z.number(),
  sequencia: z.number(),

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

});

export type ChecklistNewItemFormData = z.infer<typeof ChecklistNewItemSchema>;
export type ChecklistItemFormData = z.infer<typeof ChecklistItemSchema>;
export type ChecklistFormData = z.infer<typeof ChecklistSchema>;
export type ChecklistProductItemData = z.infer<
  typeof ChecklistProductItemSchema
>;
