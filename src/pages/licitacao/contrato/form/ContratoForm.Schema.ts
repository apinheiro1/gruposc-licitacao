import { zod as z } from "gruposc-ui";

const requiredFieldMessage = "Campo obrigatório";

const OptionSchema = z.object({
  label: z.union([z.string(), z.number()]),
  value: z.union([z.string(), z.number()]),
  disabled: z.boolean().optional(),
  data: z.any(),
});

export type SelectOptionTypeData = z.infer<typeof OptionSchema>;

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

export const ContratoLicitacaoFaturamentoSchema = z.object({
  descricao: z.string(),
  contratoLicitacaoId: z.string(),
  clienteId: z.number(),
  estabelecimentoId: z.string(),
  clienteIdFaturamento: z.number(),
  clienteCNPJ: z.string(),
  clienteIdERP: z.string(),
  clienteRazaoSocial: z.string(),
  representanteId: z.string(),
  representanteNome: z.string(),
  contratoLicitacaoFaturamentoSeq: z.number(),
  vinculado: z.boolean(),
  contratoLicitacaoFaturamentoSeqColection: z.string(),
  clienteIdCollection: z.string(),
  contratoLicitacaoSeq: z.number(),
});

export const ContratoLicitacaoEnderecoSchema = z.object({
  contratoLicitacaoId: z.string(),
  clienteId: z.number(),
  estabelecimentoId: z.string(),
  contratoLicitacaoSeq: z.number(),
  clienteIdFaturamento: z.number(),
  tipoEnderecoId: z.string(),
  clienteEnderecoSeq: z.number(),
});

export const ContratoLicitacaoItemSchema = z.object({
  contratoLicitacaoId: z.string(),
  clienteId: z.number(),
  estabelecimentoId: z.string(),
  itemId: z.string(),
  contratoLicitacaoSeq: z.number(),
  fabricanteId: z.string(),
  itemQuantidade: z.number(),
  itemValorNegociado: z.number(),
  itemPrecoFabrica: z.number(),
  itemValorDesconto: z.number(),
  itemQuantidadeFaturada: z.number(),
  itemSaldoContrato: z.number(),
  itemValorDescontoCAP: z.number(),
  precoCompra: z.number(),
  licitLab: z.string(),
  statusLab: z.string(),
  sequencEdital: z.string(),
});

export const ContratoClienteIdSchema = z.object({
  clienteCNPJ: z.string(),
  clienteId: z.number(),
  clienteIdERP: z.string().nullable().optional(),
  clienteIdSap: z.string().nullable().optional(),
  clienteRazaoSocial: z.string(),
  representanteId: z.string(),
  representanteNome: z.string(),
  ufId: z.string().nullable().optional(),
  clienteTipoCredito: z.string(),
});

export type ClienteApiList = z.infer<typeof ContratoClienteIdSchema>;

export const ContratoSchema = z.object({
  contratoLicitacaoId: z.string(),
  clienteId: ContratoClienteIdSchema,
  estabelecimentoId: OptionSchema.nullable(),
  contratoLicitacaoSeq: z.number().nullable().optional(),
  // representanteId: z.string().nullable().optional(),
  modalidadeLicitacaoId: OptionSchema.nullable(),
  contratoLicitacaoVigencia: z.string(),
  contratoLicitacaoValidade: z.string(),
  contratoLicitacaoPrazo: z.number(),
  contratoLicitacaoBancario: z.string(),
  contratoLicitacaoDoctEfetivo: z.string(),
  contratoLicitacaoObservacoes: z.string(),
  contratoLicitacaoDataEmissao: z.string(),
  contratoStatusId: z.string().nullable().optional(),
  contratoLicitacaoProcesso: z.string(),
  contratoLicitacaoDataEncerramento: z.string().nullable().optional(),
  acaoJudicial: z.boolean().optional(),
  propostaIdOrigem: z.number().nullable().optional(),
  ataRecebida: z.boolean().optional(),
  multa: z.boolean().optional(),
  contratoStatusDescricao: z.string().nullable().optional(),
  pathArquivos: z.string(),
  contratoSubStatusId: OptionSchema.nullable(),
});

export type ContratoFormData = z.infer<typeof ContratoSchema>;

export type ContratoLicitacaoFaturamentoFormData = z.infer<
  typeof ContratoLicitacaoFaturamentoSchema
>;
export type ContratoLicitacaoEnderecoFormData = z.infer<
  typeof ContratoLicitacaoEnderecoSchema
>;

export const ContratoItemSchema = z.object({
  itemId: z.string().optional(),
  unidadeMedidaId: z.string().optional(),
  itemDescricao: z.string().optional(),
  itemInfComplementar: z.string().optional(),
  itemPesoBruto: z.number().optional(),
  itemPesoLiquido: z.number().optional(),
  familiaComercialId: z.string().optional(),
  familiaMaterialId: z.string().optional(),
  grupoEstoqueId: z.string().optional(),
  fabricanteId: z.string().optional(),
  quantidade: z.number().optional(),
  valorNegociado: z.number().optional(),
  classificacaoFiscalId: z.string().optional(),
  itemRefrigerado: z.boolean().optional(),
  itemControlado: z.boolean().optional(),
  tipoProdutoId: z.string().optional(),
  dataImplant: z.string().datetime().optional(),
  itemCodEMS: z.string().optional(),
  precoFabrica: z.number().optional(),
  itemValorDesconto: z.number().optional(),
  itemValorDescontoCAP: z.number().optional(),
  precoCompra: z.number().optional(),
  itemCodigoOrigem: z.string().optional(),
  itemCodTributacaoICMS: z.string().optional(),
  itemAliquotaIPI: z.number().optional(),
  itemCodRefer: z.string().optional(),
  itemObsoleto: z.boolean().optional(),
  itemConv118: z.boolean().optional(),
  itemIsentoIcms: z.boolean().optional(),
  itemCategoria: z.string().optional(),
  codigoSap: z.string().optional(),
  codidentific: z.number().optional(),
  itemForma: z.string().optional(),
  itemConcentracao: z.string().optional(),
  itemQtdEmbalagem: z.string().optional(),
  itemTipoCarga: z.string().optional(),
  licitLab: z.string().optional(),
  statusLab: OptionSchema.nullable().optional(),
});

export const ContratoEnderecoSchema = z.object({
  tipo: z.string(),
  obs: z.string(),
  endereco: z.string(),
  status: z.string(),
  cep: z.string(),
  bairro: z.string(),
  cidade: OptionSchema.nullable().optional(),
  uf: OptionSchema.nullable().optional(),
  pais: OptionSchema.nullable().optional(),
  representante: z.string(),
});

export const ContratoDocumentoSchema = z.object({
  obs: z.string().optional(),
  nome: z.string().min(1, requiredFieldMessage),
});

export const ListContratoItemSchema = z.array(ContratoItemSchema);

export type ContratoItemFormData = z.infer<typeof ContratoItemSchema>;
export type ContratoDocumentoFormData = z.infer<typeof ContratoDocumentoSchema>;
export type ContratoEnderecoFormData = z.infer<typeof ContratoEnderecoSchema>;
