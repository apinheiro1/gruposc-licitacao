export interface ImportacaoDadosAdicionaisItensApiList {
  itemId: string;
  rms: string;
  codGGREM: string;
  validade: string;
  procedencia: string;
  fabricante: string;
  usuario: string;
  dataCarga: string;
  itemDescricao?: string | null;
}

export interface ImportacaoDadosAdicionaisItensApiListValidate {
  isValid: boolean;
  validacao: string;
  itemId: string;
  rms: string;
  codGGREM: string;
  validade: string;
  procedencia: string;
  fabricante: string;
}

export interface ImportacaoDadosAdicionaisItensFormData {
  itemId: number;
  rms: number;
  codGGREM: number;
  validade: number;
  procedencia: string;
  fabricante: string;
}

export interface ImportacaoDadosAdicionaisItensFormDataNewItem {
  itemId: string;
  rms: string;
  codGGREM: string;
  validade: string;
  procedencia: string;
  fabricante: string;
}

