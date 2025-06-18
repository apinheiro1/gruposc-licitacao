import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { EstabelecimentoApiList } from "../types/EstabelecimentoTypes";

class EstabelecimentoService {
  list = () => {
    return apiBaseAprovarEmpenhoQuery<EstabelecimentoApiList[]>({
      url: "/estabelecimento",
      method: "GET",
    })
  };
}

export default new EstabelecimentoService();
