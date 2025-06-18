import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { FabricanteApiList } from "../types/FabricanteTypes";

class FabricanteService {
  list = () => {
    return apiBaseAprovarEmpenhoQuery<FabricanteApiList[]>({
      url: "/fabricante",
      method: "GET",
    })
  };
}

export default new FabricanteService();
