import { apiBaseLicitacoesQuery, licitacaoApi } from "@/utils/Api";
import { ChecklistApiList, ChecklistGetParams } from "../types/ChecklistTypes";

class ChecklistService {
  list = (data?: ChecklistGetParams) => {
    return apiBaseLicitacoesQuery<ChecklistApiList[]>({
      url: "/registros",
      method: "POST",
      data,
    })
  };
}

export default new ChecklistService();
