import { apiBasePropostaQuery } from "@/utils/Api";
import { DadosBancariosApiList } from "../types/DadosBancarioTypes";

class DadosBancariosService {
  list = (id: string) => {
    return apiBasePropostaQuery<DadosBancariosApiList[]>({
      url: `/proposta/DadosBancarios/${id}`,
      method: "GET",
    });
  };
}




export default new DadosBancariosService();
