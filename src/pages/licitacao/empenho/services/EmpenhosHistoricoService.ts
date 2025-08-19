import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'
import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api"
import { EmpenhosHistoricoApiList } from "../types/EmpenhosHistoricoTypes"
import { EmpenhoQuery } from '../types/EmpenhoTypes'

class EmpenhosHistoricoService {
  list = (params: EmpenhoQuery) => {
    return apiBaseAprovarEmpenhoQuery<
      ResponseHasNextType<EmpenhosHistoricoApiList[]>
    >({
      url: '/get-all-historico',
      method: 'GET',
      params
    });
  };
}

export default new EmpenhosHistoricoService();
