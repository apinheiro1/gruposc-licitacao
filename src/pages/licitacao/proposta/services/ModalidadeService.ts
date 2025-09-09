import { apiBaseLicitacoesQuery } from "@/utils/Api";
import { ModalidadeApiList } from "../types/ModalidadeTypes";

class ModalidadeService {
  list = () => {
    return apiBaseLicitacoesQuery<ModalidadeApiList[]>({
      url: "/modalidades",
      method: "GET",
    });
  };
}

export default new ModalidadeService();
