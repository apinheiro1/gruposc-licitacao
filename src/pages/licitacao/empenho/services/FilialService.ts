import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { FiliasApiList } from "../types/FiliasTypes";

class FilialService {
  list = () => {
    return apiBaseAprovarEmpenhoQuery<FiliasApiList[]>({
      url: "/filiais",
      method: "GET",
    })
  };
}

export default new FilialService();
