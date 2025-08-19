import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'
import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api"
import { ClientesEmpenhoApiList } from "../types/ClientesEmpenhoTypes"

class ClientesEmpenhoService {
  contratoCliente = (params: any) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<ClientesEmpenhoApiList>>({
      url: "/contratos-cliente",
      method: "GET",
      params,
    })
  };
}

export default new ClientesEmpenhoService();
