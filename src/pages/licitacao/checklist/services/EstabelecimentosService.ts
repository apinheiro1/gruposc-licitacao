import { apiBaseLicitacoesQuery } from "@/utils/Api";
import { EstabelecimentoApiList } from "../types/EstabelecimentoTypes";
import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'

class EstabelecimentosService {
  list = () => {
    return apiBaseLicitacoesQuery<ResponseHasNextType<EstabelecimentoApiList>>({
      url: "/estabelecimentos",
      method: "GET",
      params: {
        pageNumber: 0,
        pageSize: 150
      },
    })
  };
}

export default new EstabelecimentosService();
