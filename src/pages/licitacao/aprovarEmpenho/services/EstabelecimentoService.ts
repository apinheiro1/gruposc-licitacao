import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { EstabelecimentoApiList } from "../types/EstabelecimentoTypes";

class EstabelecimentoService {
  list = () => {
    return apiBaseAprovarEmpenhoQuery<{result: EstabelecimentoApiList[]}>({
      url: "/estabelecimento",
      method: "GET",
    }).then(response => response.result)
  };
}

export default new EstabelecimentoService();
