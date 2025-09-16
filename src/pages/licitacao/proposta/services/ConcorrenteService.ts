import { ConcorrenteApiList } from "../types/ConcorrentesTypes";
import { apiBasePropostaQuery, apiBasePropostaMutation } from "@/utils/Api";

class ConcorrentesService {

  list = (id: string) => {
    return apiBasePropostaQuery<ConcorrenteApiList[]>({
      url: `/concorrente/${id}/concorrente`,
      method: "GET",
    });
  };

  createProposta = (data?: any) => {
    return apiBasePropostaMutation<any>({
      url: `/proposta/${data}`,
      method: "Post",
      data,
    })
  };
}






export default new ConcorrentesService();
