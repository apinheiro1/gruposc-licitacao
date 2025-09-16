import { zod as z } from "gruposc-ui";

export const PedidoDeVendaFormSchema = z.object({
});

export type PedidoDeVendaFormData = z.infer<typeof PedidoDeVendaFormSchema>;
