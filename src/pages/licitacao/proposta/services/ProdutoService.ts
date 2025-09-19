import { apiBaseLicitacoesQuery } from "@/utils/Api";
import {
  ItemDetailsGetParams,
  ProdutoApiList,
  ProdutoItemApiDetails,
  ProdutoItemsGetParams,
} from "../types/ProdutoTypes";
import { ProdutoApiListPaginated } from "../../checklist/types/ProdutoTypes";

class ProdutoService {
  list = () => {
    return apiBaseLicitacoesQuery<ProdutoApiListPaginated>({
      url: "/produtos",
      method: "GET",
    });
  };

  listItems = (params?: ProdutoItemsGetParams) => {
    return apiBaseLicitacoesQuery<ProdutoApiList[]>({
      url: "/produtos/itens",
      method: "GET",
      params,
    });
  };

  getItemDetails = (params: ItemDetailsGetParams) => {
    return apiBaseLicitacoesQuery<ProdutoItemApiDetails | null>({
      url: "/produtos/grid",
      method: "GET",
      params,
    }).then((response) =>
      typeof response === "object" && response != null ? response : null
    );
  };
}

export default new ProdutoService();
