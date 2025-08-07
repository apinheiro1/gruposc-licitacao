import { z } from "zod";

const ImportacaoDadosAdicionaisItensImportSchema = z.array(z.object({
  id: z.number(),
  produto: z.number(),
  rms: z.number(),
  grem: z.number(),
  validade: z.string(),
  procedencia: z.string(),
  excluir: z.string(),
}));

export default ImportacaoDadosAdicionaisItensImportSchema;