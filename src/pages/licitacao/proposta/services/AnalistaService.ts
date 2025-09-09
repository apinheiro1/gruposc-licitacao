import { apiBasePropostaQuery } from "@/utils/Api";
import { AnalistaApiList } from "../types/AnalistaTypes";

class AnalistaService {
  list = () => {
    return apiBasePropostaQuery<AnalistaApiList[]>({
      url: "/analista",
      method: "GET",
    });
  };
}

export default new AnalistaService();
