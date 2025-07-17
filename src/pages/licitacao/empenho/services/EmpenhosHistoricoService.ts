import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { EmpenhosHistoricoApiList } from "../types/EmpenhosHistoricoTypes";
import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'

class EmpenhosHistoricoService {
  list = () => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<EmpenhosHistoricoApiList[]>>({
      url: "/get-all-historico",
      method: "GET",
    })
  };
}

export default new EmpenhosHistoricoService();
