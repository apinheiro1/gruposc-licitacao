import { apiBaseLicitacoesQuery } from "@/utils/Api";
import { FabricanteApiList } from "../types/FabricanteTypes";

class FabricanteService {
  list = () => {
    return apiBaseLicitacoesQuery<FabricanteApiList[]>({
      url: "/fabricantes",
      method: "GET",
    });
  };
}

export default new FabricanteService();
