import { apiBaseAprovarEmpenhoQuery, apiBaseLicitacoesQuery } from "@/utils/Api";
import { AprovarEmpenhoApiList } from "../types/AprovarEmpenhoTypes";

class AprovarEmpenhoService {
  list = () => {
    return apiBaseAprovarEmpenhoQuery<AprovarEmpenhoApiList[]>({
      url: "/seleciona",
      method: "GET",
    })
  };
}

export default new AprovarEmpenhoService();
