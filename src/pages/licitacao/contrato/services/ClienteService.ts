import { apiBaseContratoQuery } from "@/utils/Api";
import { ClienteByFilterParams, ClienteEnderecoApiList, ClienteEnderecoPadraoApi, ClienteGetParams } from "../types/ClienteTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { ClienteApiList } from "../form/ContratoForm.Schema";

class ClienteService {
  list = (params?: ClienteByFilterParams) => {
    return apiBaseContratoQuery<ResponseHasNextType<ClienteApiList>>({
      url: "/clientes/ByFilter",
      method: "GET",
      params,
    });
  };

  get = (params?: ClienteGetParams) => {
    return apiBaseContratoQuery<ClienteApiList[]>({
      url: "/clientes/clientes",
      method: "GET",
      params,
    });
  };

  listEnderecos = (clienteId: string | number) => {
    return apiBaseContratoQuery<ClienteEnderecoApiList[]>({
      url: `/clientes/clienteEnderecos`,
      method: "GET",
      params: {
        clienteId
      }
    });
  };

  getEnderecoPadraoCliente = (clienteId: string | number) => {
    return apiBaseContratoQuery<ClienteEnderecoPadraoApi>({
      url: `/clientes/clienteEnderecoPadraoCliente`,
      method: "GET",
      params: {
        clienteId
      }
    });
  };
}

export default new ClienteService();
