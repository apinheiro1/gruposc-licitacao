import {
  apiBaseAprovarEmpenhoQuery,
  apiBaseLicitacoesQuery,
} from "@/utils/Api";
import { AprovarEmpenhoApiList } from "../types/AprovarEmpenhoTypes";
import { AprovarEmpenhoStatus } from "../constants/AprovarEmpenhoConstants";

class AprovarEmpenhoService {
  list = (params?: Record<string, any>) => {
    return apiBaseAprovarEmpenhoQuery<any>({
      url: "/aprovar-empenhos/aprovacoes",
      method: "GET",
      params,
    });
  };

  confirmApprove = (params?: Record<string, any>) => {
    return apiBaseAprovarEmpenhoQuery<any>({
      url: "/aprovar-empenhos/aprovacao-itens",
      method: "POST",
      params,
    });
  };
}

export default new AprovarEmpenhoService();
