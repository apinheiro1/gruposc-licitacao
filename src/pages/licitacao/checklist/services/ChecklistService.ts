import { apiBaseLicitacoesMutation, apiBaseLicitacoesQuery, licitacaoApi } from "@/utils/Api";
import { ChecklistApiList, ChecklistGetApi, ChecklistGetParams } from "../types/ChecklistTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";

class ChecklistService {
  listTimeline = (params?: ChecklistGetParams) => {
    console.log('params ChecklistGetParam listTimelines:', params);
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

  getChecklist = (id: string) => {
    return apiBaseLicitacoesQuery<ChecklistGetApi>({
      url: `/registros/${id}`,
      method: "GET",
    })
  };
}

export default new ChecklistService();
