import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { ModalidadesApiList } from "../types/ModalidadesTypes";
import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'

class ModalidadesService {
  list = () => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<ModalidadesApiList>>({
      url: "/modalidades",
      method: "GET",
    })
  };
}

export default new ModalidadesService();
