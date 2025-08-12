import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { FabricanteApiList, FabricanteGetParams } from "../types/FabricanteTypes";

class FabricanteService {
  list = (params?: FabricanteGetParams) => {
    return apiBaseAprovarEmpenhoQuery<FabricanteApiList[]>({
      url: "/aprovar-empenhos/fabricante",
      method: "GET",
      params,
    })
  };
}

export default new FabricanteService();
