import { apiBaseLicitacoesQuery } from "@/utils/Api";
import { EstabelecimentoApiList } from "../types/EstabelecimentoTypes";

class EstabelecimentosService {
  list = () => {
    return apiBaseLicitacoesQuery<EstabelecimentoApiList[]>({
      url: "/estabelecimentos",
      method: "GET",
    })
  };
}

export default new EstabelecimentosService();
