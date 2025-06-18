import { apiBaseAprovarEmpenhoQuery, apiBaseLicitacoesQuery } from "@/utils/Api";
import { StatusApiList } from "../types/StatusTypes";

class StatusService {
  list = () => {
    return apiBaseAprovarEmpenhoQuery<StatusApiList[]>({
      url: "/situacao",
      method: "GET",
    })
  };
}

export default new StatusService();
