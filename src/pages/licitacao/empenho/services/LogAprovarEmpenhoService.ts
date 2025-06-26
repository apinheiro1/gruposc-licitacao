import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { EmpenhoHistoricoItem } from "../types/EmpenhoHistoricoItemTypes"
import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'
import { EmpenhoParams } from '../types/LogAprovarEmpenhoTypes'

class LogAprovarEmpenhoService {
  listDataUser = (params?: Partial<EmpenhoParams>) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<EmpenhoParams>>({
      url: "/aprovar-empenhos/historico-aprovacao/detalhe",
      method: "GET",
      params,
    })
  };

  listDataFiles = (params?: Partial<EmpenhoParams>) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<EmpenhoParams>>({
      url: "/aprovar-empenhos/anexos-aprovacao/listar",
      method: "GET",
      params,
    })
  };

  downloadDataFile = (params?: Partial<EmpenhoParams>) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<EmpenhoParams>>({
      url: "/aprovar-empenhos/anexos-aprovacao/download",
      method: "GET",
      params,
    })
  };
}

export default new LogAprovarEmpenhoService();
