import { apiBaseContratoQuery } from "@/utils/Api";
import {
  FabricanteApiList,
  FabricanteItemApiList,
  FabricanteItemParams,
  FabricanteNomesComerciaisApiList,
  FabricanteNomesComerciaisParams,
  FabricanteNomesQuimicosApiList,
  FabricanteNomesQuimicosParams,
} from "../types/FabricanteTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";

class FabricanteService {
  list = () => {
    return apiBaseContratoQuery<FabricanteApiList[]>({
      url: "/fabricante/fabricante",
      method: "GET",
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
