import { apiBaseContratoQuery } from "@/utils/Api";
import { RepresentanteApiList } from "../types/RepresentanteTypes";

class RepresentanteService {
  list = () => {
    return apiBaseContratoQuery<RepresentanteApiList[]>({
      url: "/representante",
      method: "GET",
    });
  };
}

export default new RepresentanteService();
