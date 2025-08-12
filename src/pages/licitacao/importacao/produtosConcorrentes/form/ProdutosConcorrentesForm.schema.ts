import { z } from "zod";

export const ProdutosConcorrentesFormSchema = z.object({
  descricao: z.string().min(1, "Descrição é obrigatória").max(50),
  id: z.number().optional(),
  usuario: z.string().optional(),
});