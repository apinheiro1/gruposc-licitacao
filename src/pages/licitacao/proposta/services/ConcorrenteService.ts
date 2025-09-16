import { apiBasePropostaQuery } from "@/utils/Api";
import { ConcorrenteApiList } from "../types/ConcorrentesTypes";

class ConcorrentesService {

  list = (id: string) => {
    return apiBasePropostaQuery<ConcorrenteApiList[]>({
      url: `/concorrente/${id}/concorrente`,
      method: "GET",
    });
  };
}




export default new ConcorrentesService();
