import { apiBaseContratoQuery } from "@/utils/Api";
import { ModalidadeApiList } from "../types/ModalidadeTypes";

class ModalidadeService {
  list = () => {
    return apiBaseContratoQuery<ModalidadeApiList[]>({
      url: "/modalidade",
      method: "GET",
    });
  };
}

export default new ModalidadeService();
