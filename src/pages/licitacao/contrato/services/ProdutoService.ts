import { apiBaseContratoQuery } from "@/utils/Api";
import { ProdutoApiList, ProdutoApiListParams } from "../types/ProdutoTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";

class ProdutoService {
  list = (params: ProdutoApiListParams) => {
    return apiBaseContratoQuery<ResponseHasNextType<ProdutoApiList>>({
      url: "/produto",
      method: "GET",
      params,
    });
  };

  listItem = () => {
    return apiBaseContratoQuery<ResponseHasNextType<any>>({
      url: "/licitacoes/item",
      method: "GET",
    });
  };
}

export default new ProdutoService();
