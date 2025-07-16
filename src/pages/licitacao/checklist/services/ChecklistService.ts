import { apiBaseLicitacoesMutation, apiBaseLicitacoesQuery, licitacaoApi } from "@/utils/Api";
import { ChecklistApiList, ChecklistGetApi, ChecklistGetParams } from "../types/ChecklistTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { removeUndefined } from '@/hooks/RemoveUndefinedParams'

class ChecklistService {
  listTimeline = (params?: ChecklistGetParams) => {
    console.log('params:', params)
    const cleanedParams = removeUndefined(params ?? {});
    return apiBaseLicitacoesQuery<ResponseHasNextType<ChecklistApiList>>({
      url: "/registros-timeline",
      method: "GET",
      params: cleanedParams,
    })
  };

  create = (data?: any) => {
    return apiBaseLicitacoesMutation<any>({
      url: "/checklists",
      method: "POST",
      data,
    })
  };

  delete = (id: string) => {
    return apiBaseLicitacoesQuery<ChecklistGetApi>({
      url: `/registros/${id}`,
      method: "DELETE",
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
