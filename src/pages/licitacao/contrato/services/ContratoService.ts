import { apiBaseLicitacoesMutation, apiBaseLicitacoesQuery, apiBaseContratoQuery } from "@/utils/Api";
import { ChecklistApiList, ChecklistGetApi, ChecklistGetParams } from "../types/ContratoTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { removeUndefined } from '@/hooks/RemoveUndefinedParams'

class ChecklistService {
  listTimeline = (params?: ChecklistGetParams) => {
    const cleanedParams = removeUndefined(params ?? {});
    return apiBaseContratoQuery<ResponseHasNextType<ChecklistApiList>>({
      url: "/contrato",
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
