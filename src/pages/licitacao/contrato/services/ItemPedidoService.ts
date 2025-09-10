import { apiBaseItemPedidoQuery } from "@/utils/Api";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { GetItemFiltroParams, GetPrecoFabricaParams, GetTabelaPrecoParams, ItemPedidosApiList, ItemPedidosParams } from "../types/ItemPedidoTypes";

class ItemPedidoService {
  getItem = (params?: ItemPedidosParams) => {
    return apiBaseItemPedidoQuery<ItemPedidosApiList[]>({
      url: "/Item/GetItem",
      method: "GET",
      params,
    });
  };

  getPrecoFabrica = (params?: GetPrecoFabricaParams) => {
    return apiBaseItemPedidoQuery<ResponseHasNextType<any>>({
      url: "/Item/GetPrecoFabrica",
      method: "GET",
      params,
    });
  };

  getTabelaPreco = (params?: GetTabelaPrecoParams) => {
    return apiBaseItemPedidoQuery<ResponseHasNextType<any>>({
      url: "/Item/GetTabelaPreco",
      method: "GET",
      params,
    });
  };

  getItemFiltro = (params?: GetItemFiltroParams) => {
    return apiBaseItemPedidoQuery<ItemPedidosApiList[]>({
      url: "/Item/GetItemFiltro",
      method: "GET",
      params,
    });
  };
}

export default new ItemPedidoService();
