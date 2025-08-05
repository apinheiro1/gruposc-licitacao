import { convertToNumber, zod as z } from "gruposc-ui";
import { DescontoCap, NivelImportancia } from "../constants/ChecklistConstants";

const OptionSchema = z.object({
  label: z.union([z.string(), z.number()]),
  value: z.union([z.string(), z.number()]),
  disabled: z.boolean().optional(),
});

export const ChecklistGridItemSchema = z.object({
  sequencia: z.string().min(1, "Campo obrigatório"),
  licitLab: z.string().min(1, "Campo obrigatório"),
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

export const ChecklistSchema = z
  .object({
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
    totalTitulo: z.number(),
    titulosAcima: z.number().optional(),
    uf: z.string(),
    vigencia: z.string(),
    cod: z.string(),
    dtAbertura: z.string(),
    dtLimite: z.string(),
    prazoEntregaDias: z.number(),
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
    responsConferenc1: z.union([z.string(), z.null()]).optional(),
    responsConferenc2: z.union([z.string(), z.null()]).optional(),
    status: OptionSchema,
    capPorcent: z.number().optional(),
    validadeExigida: z.string(),
    portalPago: OptionSchema,
    clienteIdSap: z.string(),
    pathArquivos: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    const nivel = data.nivelImportanciaId?.value;

    if (
      (nivel === NivelImportancia.Alto.value ||
        nivel === NivelImportancia.MuitoAlto.value) &&
      !data.responsConferenc1
    ) {
      ctx.addIssue({
        path: ["responsConferenc1"],
        code: z.ZodIssueCode.custom,
        message: "Campo obrigatório",
      });
    }

    if (nivel === NivelImportancia.MuitoAlto.value && !data.responsConferenc2) {
      ctx.addIssue({
        path: ["responsConferenc2"],
        code: z.ZodIssueCode.custom,
        message: "Campo obrigatório",
      });
    }

    if (data.cap?.value === DescontoCap.s.value) {
      if (data.capPorcent != null && data.capPorcent <= 0) {
        ctx.addIssue({
          path: ["capPorcent"],
          code: z.ZodIssueCode.custom,
          message: "Valor deve ser maior que 0",
        });
      } else if (data.capPorcent != null && data.capPorcent > 100) {
        ctx.addIssue({
          path: ["capPorcent"],
          code: z.ZodIssueCode.custom,
          message: "Valor deve ser até 100",
        });
      } else if (data.capPorcent == null) {
        ctx.addIssue({
          path: ["capPorcent"],
          code: z.ZodIssueCode.custom,
          message: "Campo obrigatório",
        });
      }
    }
  });

export type ChecklistNewItemFormData = z.infer<typeof ChecklistNewItemSchema>;
export type ChecklistItemFormData = z.infer<typeof ChecklistItemSchema>;
export type ChecklistFormData = z.infer<typeof ChecklistSchema>;
export type ChecklistProductItemData = z.infer<
  typeof ChecklistProductItemSchema
>;
