import { Modal } from "gruposc-ui";
import { AprovarEmpenhoApiList } from "../../types/AprovarEmpenhoTypes";

interface LogAprovarEmpenhoProps {
  item: AprovarEmpenhoApiList | null;
  onClose: () => void;
}

export function LogAprovarEmpenho({ item, onClose }: LogAprovarEmpenhoProps) {
  function handleClose() {
    onClose?.();
  }

  return (
    <Modal
      maxWidth="md"
      fullWidth
      title="Log de Aprovação e Reprovação"
      open={item != null}
      onClose={handleClose}
    ></Modal>
  );
}
