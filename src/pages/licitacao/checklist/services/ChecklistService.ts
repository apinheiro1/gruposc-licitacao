import { apiBaseLicitacoesMutation, apiBaseLicitacoesQuery, licitacaoApi } from "@/utils/Api";
import { ChecklistApiList, ChecklistGetParams } from "../types/ChecklistTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";

class ChecklistService {
  listTimeline = (params?: ChecklistGetParams) => {
    return apiBaseLicitacoesQuery<ResponseHasNextType<ChecklistApiList>>({
      url: "/registros-timeline",
      method: "GET",
      params,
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
