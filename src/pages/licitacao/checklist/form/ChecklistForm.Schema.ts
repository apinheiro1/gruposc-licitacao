import { convertToNumber, zod as z } from "gruposc-ui";
import {
  ChecklistStatus,
  DescontoCap,
  NivelImportancia,
} from "../constants/ChecklistConstants";
import dayjs from "dayjs";

const requiredFieldMessage = "Campo obrigatório";

const OptionSchema = z.object({
  label: z.union([z.string(), z.number()]),
  value: z.union([z.string(), z.number()]),
  disabled: z.boolean().optional(),
});

export const ChecklistGridItemSchema = z.object({
  sequencia: z.string().min(1, requiredFieldMessage),
  licitLab: z.string().nullable().optional(),
  descontAcaoJurid: z.union([z.string(), z.number()]),
  qtdUNDCXA: z.union([z.string(), z.number()]),
  qtdEdital: z.union([z.string(), z.number()]),
  meEpp: z.string(),
  dataSolicitacao: z.string().nullable().optional(),
  estabelecimentoId: z.string(),
  autorizado: z.string(),
  dataRetornoLab: z.string().length(10),
});

export function getListChecklistGridItemSchema(
  statusChecklist: z.infer<typeof OptionSchema>
) {
  return statusChecklist?.value === ChecklistStatus.sol.value
    ? z.array(
        ChecklistGridItemSchema.extend({
          licitLab: z
            .string()
            .nullable()
            .transform((val) => val ?? "")
            .refine((val) => val.trim().length > 0, {
              message: requiredFieldMessage,
            }),
        })
      )
    : z.array(ChecklistGridItemSchema);
}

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
  codigoSap: z.string().nullable(),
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
    cnpj: z.string().min(1, requiredFieldMessage),
    clienteCNPJ: z.object({
      clienteCNPJ: z.string().min(1, requiredFieldMessage),
      clienteId: z.string().min(1, requiredFieldMessage),
      clienteIdERP: z.string().min(1, requiredFieldMessage),
      clienteIdSap: z.string().min(1, requiredFieldMessage),
      clienteRazaoSocial: z.string().min(1, requiredFieldMessage),
      ufId: z.string(),
      totalTitulo: z.number(),
    }),
    clienteId: z.string(),
    razao: z.string().min(1, requiredFieldMessage),
    icms: z.preprocess(
      convertToNumber,
      z.number().min(0.01).positive()
    ) as unknown as z.ZodOptional<z.ZodNullable<z.ZodNumber>>,
    totalTitulo: z.number().optional(),
    titulosAcima: z.number().optional(),
    uf: z.string().min(1, requiredFieldMessage),
    vigencia: z.string().min(1, requiredFieldMessage),
    cod: z.string().min(1, requiredFieldMessage),
    dtAbertura: z.string().min(1, requiredFieldMessage),
    dtLimite: z.string().min(1, requiredFieldMessage),
    prazoEntregaDias: z.number().min(1, requiredFieldMessage),
    dtCredenc: z.string().min(1, requiredFieldMessage),
    formaEnvioId: OptionSchema.nullable().optional(),
    nivelImportanciaId: OptionSchema.nullable().refine(
      (value) => value !== null,
      {
        message: requiredFieldMessage,
      }
    ),
    modalidadeId: OptionSchema.nullable().refine((value) => value !== null, {
      message: requiredFieldMessage,
    }),
    cap: OptionSchema.nullable().refine((value) => value !== null, {
      message: requiredFieldMessage,
    }),
    processo: z.string().min(1, requiredFieldMessage),
    edital: z.string().min(1, requiredFieldMessage),
    dtEnvioDoc: z.string().optional(),
    observacao: z.string().optional(),
    responsCaptacao: z.string().min(1, requiredFieldMessage),
    responsAutoriz: OptionSchema.nullable().optional(),
    responsConferenc1: z.union([z.string(), z.null()]).optional(),
    responsConferenc2: z.union([z.string(), z.null()]).optional(),
    status: OptionSchema.nullable().refine((value) => value !== null, {
      message: requiredFieldMessage,
    }),
    capPorcent: z.number().optional(),
    validadeExigida: z.string().min(1, requiredFieldMessage),
    portalPago: OptionSchema.nullable().refine((value) => value !== null, {
      message: requiredFieldMessage,
    }),
    clienteIdSap: z.string().min(1, requiredFieldMessage),
    pathArquivos: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    const nivel = data.nivelImportanciaId?.value;
    const dtLimite = dayjs(data.dtLimite);
    const dtAbertura = dayjs(data.dtAbertura);

    if (
      (nivel === NivelImportancia.Alto.value ||
        nivel === NivelImportancia.MuitoAlto.value) &&
      !data.responsConferenc1
    ) {
      ctx.addIssue({
        path: ["responsConferenc1"],
        code: z.ZodIssueCode.custom,
        message: requiredFieldMessage,
      });
    }

    if (nivel === NivelImportancia.MuitoAlto.value && !data.responsConferenc2) {
      ctx.addIssue({
        path: ["responsConferenc2"],
        code: z.ZodIssueCode.custom,
        message: requiredFieldMessage,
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
          message: requiredFieldMessage,
        });
      }
    }

    if (dayjs(dtLimite).diff(dtAbertura) > 0) {
      ctx.addIssue({
        path: ["dtLimite"],
        code: z.ZodIssueCode.custom,
        message: "A Data Limite tem que ser anterior ou igual a Data de Abertura.",
      });
    }

    if (!dayjs(data.dtCredenc).isBefore(dayjs(dtLimite).format('YYYY-MM-DD'))) {
      ctx.addIssue({
        path: ["dtCredenc"],
        code: z.ZodIssueCode.custom,
        message: "Data de credenciamento deve ser anterior à Data Limite",
      });
    }
  });

export type ChecklistNewItemFormData = z.infer<typeof ChecklistNewItemSchema>;
export type ChecklistItemFormData = z.infer<typeof ChecklistItemSchema>;
export type ChecklistFormData = z.infer<typeof ChecklistSchema>;
export type ChecklistProductItemData = z.infer<
  typeof ChecklistProductItemSchema
>;
