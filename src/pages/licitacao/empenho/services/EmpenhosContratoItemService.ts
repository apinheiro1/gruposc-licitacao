import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'
import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api"
import { EmpenhosContratoItemApiList } from "../types/EmpenhosContratoItemTypes"

class EmpenhosContratoItemService {
  list = (params) => {
     return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<EmpenhosContratoItemApiList>>(
       {
         url: '/itens-contrato-para-vinculo',
         method: 'GET',
         params,
       }
     );
  };
}

export default new EmpenhosContratoItemService();
