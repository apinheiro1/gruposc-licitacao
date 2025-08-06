import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { FabricanteApiList } from "../types/FabricanteTypes";
import { FabricanteGetParams } from "../../empenho/types/FabricanteTypes";

class FabricanteService {
  list = (params?: FabricanteGetParams) => {
    return apiBaseAprovarEmpenhoQuery<FabricanteApiList[]>({
      url: "/fabricantes",
      method: "GET",
      params,
    })
  };
}

export default new FabricanteService();
