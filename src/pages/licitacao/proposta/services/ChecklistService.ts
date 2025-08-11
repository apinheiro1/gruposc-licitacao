import { apiBaseLicitacoesMutation, apiBaseLicitacoesQuery, apiBasePropostaQuery } from "@/utils/Api";
import { PropostaApiList, PropostaGetApi, PropostaGetParams } from "../types/PropostaTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { removeUndefined } from '@/hooks/RemoveUndefinedParams'

class ChecklistService {
  list = (params?: PropostaGetParams) => {
    const cleanedParams = removeUndefined(params ?? {});
    return apiBasePropostaQuery<ResponseHasNextType<PropostaApiList>>({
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
    return apiBaseLicitacoesQuery<PropostaGetApi>({
      url: `/registros/${id}`,
      method: "DELETE",
    })
  };

  getChecklist = (id: string) => {
    return apiBaseLicitacoesQuery<PropostaGetApi>({
      url: `/registros/${id}`,
      method: "GET",
    })
  };
}

export default new ChecklistService();
