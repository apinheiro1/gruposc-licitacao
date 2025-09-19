import { apiBaseLicitacoesQuery } from "@/utils/Api";
import {
  ItemDetailsGetParams,
  ProdutoApiList,
  ProdutoApiListPaginated,
  ProdutoItemApiDetails,
  ProdutoItemsGetParams,
} from "../types/ProdutoTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";

class ProdutoService {
  list = (params?: { pageNumber?: number; pageSize?: number }) => {
    return apiBaseLicitacoesQuery<ProdutoApiListPaginated>({
      url: "/produtos",
      method: "GET",
      params,
    });
  };

  listItems = (params?: ProdutoItemsGetParams) => {
    return apiBaseLicitacoesQuery<ResponseHasNextType<ProdutoApiList>>({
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
