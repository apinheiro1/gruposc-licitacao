import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { ModalidadesApiList, ModalidadesGetParams } from "../types/ModalidadesTypes";
import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'

class ModalidadesService {
  list = (params?: ModalidadesGetParams) => {
    return apiBaseAprovarEmpenhoQuery<ModalidadesApiList[]>({
      url: "/modalidades",
      method: "GET",
      params,
    })
  };
}

export default new ModalidadesService();
