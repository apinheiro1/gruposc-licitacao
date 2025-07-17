import { apiBaseLicitacoesQuery } from "@/utils/Api";
import { ClienteApiList, ClienteGetParams } from "../types/ClienteTypes";

class ClienteService {
  list = (params?: ClienteGetParams) => {
    return apiBaseLicitacoesQuery<ClienteApiList[]>({
      url: "/clientes",
      method: "GET",
      params,
    })
  };
}

export default new ClienteService();
