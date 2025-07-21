export interface ClienteApiList {
  clienteCNPJ: string;
  clienteId: string;
  clienteIdERP: string;
  clienteIdSap: string;
  clienteRazaoSocial: string;
  ufId: string;
  clienteTipoCredito: string;
}

export interface ClienteGetParams {
  cnpj?: string;
  razaoSocial?: string;
  ufId?: string;
  id?: string;
  idIERP?: string;
}
