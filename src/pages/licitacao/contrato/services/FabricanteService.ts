import { apiBaseContratoQuery } from "@/utils/Api";
import { FabricanteApiList, FabricanteItemApiList, FabricanteItemParams, FabricanteNomesComerciaisApiList, FabricanteNomesQuimicosApiList } from "../types/FabricanteTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";

class FabricanteService {
  list = () => {
    return apiBaseContratoQuery<FabricanteApiList[]>({
      url: "/fabricante/fabricante",
      method: "GET",
    });
  };

  listNomesQuimicos = (fabricanteId?: string | number) => {
    return apiBaseContratoQuery<FabricanteNomesQuimicosApiList[]>({
      url: `/fabricante/nomesQuimicos${fabricanteId != null ? `/${fabricanteId}` : ''}`,
      method: "GET",
    });
  };

  listNomeComercial = () => {
    return apiBaseContratoQuery<FabricanteNomesComerciaisApiList[]>({
      url: `/fabricante/nomeComercial`,
      method: "GET",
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
