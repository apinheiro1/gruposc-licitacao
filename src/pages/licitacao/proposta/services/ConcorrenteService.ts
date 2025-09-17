import { ConcorrenteApiList } from "../types/ConcorrentesTypes";
import { apiBasePropostaQuery, apiBasePropostaMutation } from "@/utils/Api";

class ConcorrentesService {

  list = (id: string) => {
    return apiBasePropostaQuery<ConcorrenteApiList[]>({
      url: `/concorrente/${id}/concorrente`,
      method: "GET",
    });
  };
  save = (data?: any, propostaId?: any, sequencEdital?: any) => {
    return apiBasePropostaMutation<any>({
      url: `/concorrente/${propostaId}/${sequencEdital}/alessandro.ext`,
      method: "POST",
      data,
    })
  };

  delete = (propostaId?: any, sequencEdital?: any) => {
    return apiBasePropostaMutation<any>({
      url: `/concorrente/${propostaId}/${sequencEdital}`,
      method: "DELETE",
    })
  };


}

export default new ConcorrentesService();
