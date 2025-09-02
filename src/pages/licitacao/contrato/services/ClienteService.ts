import { apiBaseContratoQuery } from "@/utils/Api";
import { ClienteEnderecoApiList, ClienteGetParams } from "../types/ClienteTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { ClienteApiList } from "../form/ContratoForm.Schema";

class ClienteService {
  list = (params?: ClienteGetParams) => {
    return apiBaseContratoQuery<ResponseHasNextType<ClienteApiList>>({
      url: "/clientes/ByFilter",
      method: "GET",
      params,
    });
  };

  listEnderecos = (clienteId: string | number) => {
    return apiBaseContratoQuery<ClienteEnderecoApiList[]>({
      url: `/clientes/clienteEnderecos/${clienteId}`,
      method: "GET",
    });
  };
}

export default new ClienteService();
