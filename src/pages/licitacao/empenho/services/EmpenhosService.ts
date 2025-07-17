import { apiBaseAprovarEmpenhoQuery } from '@/utils/Api'

class EmpenhosService {
  list = (params) => {
    return apiBaseAprovarEmpenhoQuery<any>({
      url: "/empenhos",
      method: "GET",
      params,
     })
  };
}

export default new EmpenhosService();
