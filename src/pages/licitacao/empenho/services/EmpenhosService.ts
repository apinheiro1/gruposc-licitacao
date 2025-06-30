import { apiBaseAprovarEmpenhoQuery } from '@/utils/Api'

class EmpenhosService {
  list = () => {
    return apiBaseAprovarEmpenhoQuery<any>({
      url: "/empenhos",
      method: "GET",
     })
  };
}

export default new EmpenhosService();
