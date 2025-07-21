import { apiBaseLicitacoesMutation, apiBaseLicitacoesQuery, apiBasePropostaQuery } from "@/utils/Api";
import { ChecklistApiList, ChecklistGetApi, ChecklistGetParams } from "../types/PropostaTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { removeUndefined } from '@/hooks/RemoveUndefinedParams'

class ChecklistService {
  list = (params?: ChecklistGetParams) => {
    const cleanedParams = removeUndefined(params ?? {});
    return apiBasePropostaQuery<ResponseHasNextType<ChecklistApiList>>({
      url: "/proposta",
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

  delete = (id: number) => {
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
