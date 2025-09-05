import { apiBaseLicitacoesQuery } from "@/utils/Api";
import { ClienteApiList, ClienteGetParams } from "../types/ClienteTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";

class ClienteService {
  list = (params?: ClienteGetParams) => {
    return apiBaseLicitacoesQuery<ResponseHasNextType<ClienteApiList>>({
      url: "/clientes",
      method: "GET",
      params,
    });
  };
}

export default new ClienteService();
