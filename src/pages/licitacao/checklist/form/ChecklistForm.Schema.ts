import { convertToNumber, zod as z } from "gruposc-ui";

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
  sequencia: z.string(),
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
  checkListId: z.number().optional(),
  cnpj: z.string(),
  clienteCNPJ: z.object({
    clienteCNPJ: z.string(),
    clienteId: z.string(),
    clienteIdERP: z.string(),
    clienteIdSap: z.string(),
    clienteRazaoSocial: z.string(),
    ufId: z.string(),
  }),
  clienteId: z.string(),
  razao: z.string(),
  icms: z.preprocess(
    convertToNumber,
    z.number().min(0.01).positive()
  ) as unknown as z.ZodOptional<z.ZodNullable<z.ZodNumber>>,
  totalTitulo: z.string(),
  titulosAcima: z.number().optional(), // é numerico
  uf: z.string(),
  vigencia: z.string(),
  cod: z.string(),
  dtAbertura: z.string(),
  dtLimite: z.string(),
  prazoEntregaDias: z.string(), // é numerico
  dtCredenc: z.string(),
  formaEnvioId: OptionSchema.optional(),
  nivelImportanciaId: OptionSchema,
  modalidadeId: OptionSchema,
  cap: OptionSchema,
  processo: z.string(),
  edital: z.string(),
  dtEnvioDoc: z.string(),
  observacao: z.string().optional(),
  responsCaptacao: z.string(),
  responsAutoriz: OptionSchema,
  responsConferenc1: z.string().optional(),
  responsConferenc2: z.string().optional(),
  status: OptionSchema,
  capPorcent: z.string().optional(), // é numerico
  validadeExigida: z.string(),
  portalPago: OptionSchema,
  clienteIdSap: z.string(),
  pathArquivos: z.string().optional(),
});

export type ChecklistNewItemFormData = z.infer<typeof ChecklistNewItemSchema>;
export type ChecklistItemFormData = z.infer<typeof ChecklistItemSchema>;
export type ChecklistFormData = z.infer<typeof ChecklistSchema>;
export type ChecklistProductItemData = z.infer<
  typeof ChecklistProductItemSchema
>;
