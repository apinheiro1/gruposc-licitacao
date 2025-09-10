import { apiBaseLicitacoesQuery } from "@/utils/Api";
import { ResponsavelProcessoApiList } from "../types/ResponsavelProcessoTypes";

class ResponsavelProcessoService {
  list = () => {
    return apiBaseLicitacoesQuery<ResponsavelProcessoApiList[]>({
      url: "/responsaveisProcessos",
      method: "GET",
    });
  };
}

export default new ResponsavelProcessoService();
