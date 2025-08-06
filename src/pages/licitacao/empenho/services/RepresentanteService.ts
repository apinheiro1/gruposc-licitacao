import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { RepresentanteApiList, RepresentanteGetParams } from "../types/RepresentanteTypes";

class RepresentanteService {
  list = (params?: RepresentanteGetParams) => {
    return apiBaseAprovarEmpenhoQuery<RepresentanteApiList[]>({
      url: "/representantes",
      method: "GET",
      params,
    })
  };
}

export default new RepresentanteService();
