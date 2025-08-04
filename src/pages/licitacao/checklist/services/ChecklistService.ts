import {
  apiBaseLicitacoesMutation,
  apiBaseLicitacoesQuery,
} from "@/utils/Api";
import {
  ChecklistApiList,
  ChecklistGetApi,
  ChecklistGetParams,
} from "../types/ChecklistTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { removeUndefined } from "@/hooks/RemoveUndefinedParams";
import { ExportarPageSize } from "@/constants/ExportarConstants";

class ChecklistService {
  list = (params?: ChecklistGetParams) => {
    const cleanedParams = removeUndefined(params ?? {});
    return apiBaseLicitacoesQuery<ResponseHasNextType<ChecklistApiList>>({
      url: "/registros",
      method: "GET",
      params: cleanedParams,
    });
  };

  exportResumido = (params?: ChecklistGetParams) => {
    const cleanedParams = removeUndefined(params ?? {});
    return apiBaseLicitacoesQuery<Blob>({
      url: "/relatorio-resumido",
      method: "GET",
      params: { ...cleanedParams, pageSize: ExportarPageSize },
      responseType: "blob",
    });
  };

  excelDetalhado = (params?: ChecklistGetParams) => {
    const cleanedParams = removeUndefined(params ?? {});
    return apiBaseLicitacoesQuery<Blob>({
      url: "/relatorio-detalhado",
      method: "GET",
      params: { ...cleanedParams, pageSize: ExportarPageSize },
      responseType: "blob",
    });
  };

  save = (data?: any) => {
    return apiBaseLicitacoesMutation<any>({
      url: "/checklists",
      method: "POST",
      data,
    });
  };

  delete = (id: number) => {
    return apiBaseLicitacoesQuery<ChecklistGetApi>({
      url: `/registros/${id}`,
      method: "DELETE",
    });
  };

  getChecklist = (id: string) => {
    return apiBaseLicitacoesQuery<ChecklistGetApi>({
      url: `/registros/${id}`,
      method: "GET",
    });
  };
}

export default new ChecklistService();
