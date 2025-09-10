import { apiBaseLicitacoesQuery } from "@/utils/Api";
import { FabricanteNomesAbreviadosApiList } from "../types/FabricanteNomesAbreviadosTypes";

class FabricanteNomesAbreviadosService {
  list = () => {
    return apiBaseLicitacoesQuery<FabricanteNomesAbreviadosApiList[]>({
      url: "/fabricantesNomesAbreviados",
      method: "GET",
    });
  };
}

export default new FabricanteNomesAbreviadosService();
