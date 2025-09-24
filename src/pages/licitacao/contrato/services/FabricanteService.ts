import { apiBaseContratoQuery } from "@/utils/Api";
import {
  FabricanteApiList,
  FabricanteGetParams,
  FabricanteItemApiList,
  FabricanteItemParams,
  FabricanteNomesComerciaisApiList,
  FabricanteNomesComerciaisParams,
  FabricanteNomesQuimicosApiList,
  FabricanteNomesQuimicosParams,
} from "../types/FabricanteTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";

class FabricanteService {
  list = (params?: FabricanteGetParams) => {
    return apiBaseContratoQuery<ResponseHasNextType<FabricanteApiList>>({
      url: "/fabricante",
      method: "GET",
      params,
    });
  };

  listNomesQuimicos = (params: FabricanteNomesQuimicosParams) => {
    return apiBaseContratoQuery<ResponseHasNextType<FabricanteNomesQuimicosApiList>>({
      url: `/fabricante/nomesQuimicos`,
      method: "GET",
      params,
    });
  };

  listNomeComercial = (params: FabricanteNomesComerciaisParams) => {
    return apiBaseContratoQuery<ResponseHasNextType<FabricanteNomesComerciaisApiList>>({
      url: `/fabricante/nomeComercial`,
      method: "GET",
      params,
    });
  };

  listItens = (params: FabricanteItemParams) => {
    return apiBaseContratoQuery<ResponseHasNextType<FabricanteItemApiList>>({
      url: `/fabricante/itens`,
      method: "GET",
      params,
    });
  };
}

export default new FabricanteService();
