import { apiBaseLicitacoesQuery } from "@/utils/Api";
import { FormaEnvioApiList } from "../types/FormaEnvioTypes";

class FormaEnvioService {
  list = () => {
    return apiBaseLicitacoesQuery<FormaEnvioApiList[]>({
      url: "/formasEnvios",
      method: "GET",
    });
  };
}

export default new FormaEnvioService();
