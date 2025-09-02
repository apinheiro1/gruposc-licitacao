import { apiBaseContratoQuery } from "@/utils/Api";
import { FiliaisApiList } from "../types/FiliaisTypes";

class FilialService {
  list = () => {
    return apiBaseContratoQuery<FiliaisApiList[]>({
      url: "/filial",
      method: "GET",
    });
  };
}

export default new FilialService();
