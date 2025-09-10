export interface ClienteApiList {
  clienteCNPJ: string;
  clienteId: string;
  clienteIdERP: string;
  clienteIdSap: string;
  clienteRazaoSocial: string;
  ufId: string;
  clienteTipoCredito: string;
  totalTitulo: number;
}

export interface ClienteGetParams {
  cliente?: string;
  pageNumber?: number;
  pageSize?: number;
}
