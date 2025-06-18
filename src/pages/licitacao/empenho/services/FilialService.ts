import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { FabricanteApiList } from "../types/FabricanteTypes";

class FilialService {
  list = () => {
    return apiBaseAprovarEmpenhoQuery<FabricanteApiList[]>({
      url: "/fabricante",
      method: "GET",
    })
  };
}

export default new FilialService();
