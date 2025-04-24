import { apiBaseLicitacoesMutation, apiBaseLicitacoesQuery, licitacaoApi } from "@/utils/Api";
import { ChecklistApiList, ChecklistGetParams } from "../types/ChecklistTypes";

class ChecklistService {
  list = (data?: ChecklistGetParams) => {
    return apiBaseLicitacoesQuery<ChecklistApiList[]>({
      url: "/registros",
      method: "POST",
      data,
    })
  };

  create = (data?: any) => {
    return apiBaseLicitacoesMutation<any>({
      url: "/checklists",
      method: "POST",
      data,
    })
  };
}

export default new ChecklistService();
