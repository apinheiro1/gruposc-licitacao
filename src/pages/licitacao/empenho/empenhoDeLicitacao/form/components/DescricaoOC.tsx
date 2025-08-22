import { Modal } from 'gruposc-ui';

interface DescricaoOC {
  open: boolean;
  onClose: () => void;
  descricao: string;
}

export function DescricaoOC({ open, onClose, descricao }: DescricaoOC) {
  return (
    <Modal
      maxWidth='xl'
      fullWidth
      fullHeight
      title='Descrição'
      open={open}
      onClose={onClose}
    >
      {descricao && descricao.trim() !== '' ? descricao : 'Sem descrição'}
    </Modal>
  );
}
