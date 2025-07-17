import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { NaturezaEmpenhoApiList } from "../types/NaturezaEmpenhoTypes";
import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'

class NaturezaEmpenhoService {
  list = () => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<NaturezaEmpenhoApiList>>({
      url: "/naturezas-empenho",
      method: "GET",
    })
  };
}

export default new NaturezaEmpenhoService();
