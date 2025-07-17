import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { ClientesEmpenhoApiList } from "../types/ClientesEmpenhoTypes";
import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'

class ClientesEmpenhoService {
  contratoCliente = (params: any) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<ClientesEmpenhoApiList[]>>({
      url: "/contratos-cliente",
      method: "GET",
      params,
    })
  };
}

export default new ClientesEmpenhoService();
