import { apiBaseLicitacoesQuery, apiBasePropostaQuery } from "@/utils/Api";
import { FabricanteApiList, FabricanteApiListFromPropostaItemPaginated } from "../types/FabricanteTypes";

class FabricanteService {
  list = () => {
    return apiBaseLicitacoesQuery<FabricanteApiList[]>({
      url: "/fabricantes",
      method: "GET",
    });
  };

  listFromPropostaItem = () => {
    return apiBasePropostaQuery<FabricanteApiListFromPropostaItemPaginated>({
      url: "/fabricante",
      method: "GET",
    });
  };
}

export default new FabricanteService();
