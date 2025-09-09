import { useState, useCallback } from "react";
import { ProcessoAnexo } from "../components/ProcessoAnexo";

export function useProcessoAnexoModal() {
  const [open, setOpen] = useState(false);
  const [params, setParams] = useState<any>(null);

  const handleOpen = useCallback((p: any) => {
    setParams(p);
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  const modal = (
    <ProcessoAnexo open={open} onClose={handleClose} params={params} />
  );

  return { openProcessoAnexo: handleOpen, ProcessoAnexoModal: modal };
}
