import { z } from 'zod';

export const importacaoDadosAdicionaisItensFormSchema = z.object({
  itemId: z.number({ required_error: 'Item ID é obrigatório' }),
  rms: z.number({ required_error: 'RMS é obrigatório' }),
  codGGREM: z.number({ required_error: 'Código GGREM é obrigatório' }),
  validade: z.number({ required_error: 'Validade é obrigatória' }),
  procedencia: z.string().min(1, 'Procedência é obrigatória'),
  fabricante: z.string().min(1, 'Fabricante é obrigatório'),
});

export type ImportacaoDadosAdicionaisItensFormDataSchema = z.infer<typeof importacaoDadosAdicionaisItensFormSchema>;

