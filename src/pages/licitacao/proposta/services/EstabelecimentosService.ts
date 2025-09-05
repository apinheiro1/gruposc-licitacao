import { apiBaseLicitacoesQuery } from "@/utils/Api";
import { EstabelecimentoApiList } from "../types/EstabelecimentoTypes";
import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'

class EstabelecimentosService {
  list = () => {
    return apiBaseLicitacoesQuery<ResponseHasNextType<EstabelecimentoApiList>>({
      url: "/estabelecimentos",
      method: "GET",
    })
  };
}

export default new EstabelecimentosService();
