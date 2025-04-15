import { apiBaseLicitacoesQuery } from "@/utils/Api";
import { ProdutoApiList } from "../types/ProdutoTypes";

class ProdutoService {
  list = () => {
    return apiBaseLicitacoesQuery<ProdutoApiList[]>({
      url: "/produtos",
      method: "GET"
    })
  };
}

export default new ProdutoService();
