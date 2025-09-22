export interface ModalidadesApiList {
    modalidadeLicitacaoId: number;
    modalidadeLicitacaoDescricao: string;
}

export interface ModalidadesGetParams {
  modalidadeLicitacaoDescricao?: string;
  pageNumber?: number;
  pageSize?: number;
}
