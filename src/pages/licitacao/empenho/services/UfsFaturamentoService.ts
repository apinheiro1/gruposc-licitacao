import { apiBaseAprovarEmpenhoQuery, apiBaseLicitacoesQuery } from "@/utils/Api";
import { UfsFaturamentoTypes } from "../types/UfsFaturamentoTypes";

class UfsFaturamentoService {
  list = () => {
    return apiBaseAprovarEmpenhoQuery<UfsFaturamentoTypes[]>({
      url: "/ufsFaturamento",
      method: "GET",
    })
  };
}

export default new UfsFaturamentoService();
