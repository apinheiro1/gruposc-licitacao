import {
  apiBaseAprovarEmpenhoQuery,
  apiBaseLicitacoesQuery,
} from "@/utils/Api";
import { AprovarEmpenhoApiList } from "../types/AprovarEmpenhoTypes";
import { AprovarEmpenhoStatus } from "../constants/AprovarEmpenhoConstants";

class AprovarEmpenhoFiltroHistoricoService {
  list = (params?: Record<string, any>) => {
    return apiBaseAprovarEmpenhoQuery<any>({
      url: "/aprovar-empenhos/historico-aprovacao/listar",
      method: "GET",
      params,
    });
  };
}

export default new AprovarEmpenhoFiltroHistoricoService();
