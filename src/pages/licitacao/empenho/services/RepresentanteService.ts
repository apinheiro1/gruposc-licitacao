import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { RepresentanteApiList } from "../types/RepresentanteTypes";

class RepresentanteService {
  list = () => {
    return apiBaseAprovarEmpenhoQuery<RepresentanteApiList[]>({
      url: "/representantes",
      method: "GET",
    })
  };
}

export default new RepresentanteService();
