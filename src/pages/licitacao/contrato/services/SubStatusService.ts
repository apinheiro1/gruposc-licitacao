import { apiBaseContratoQuery } from "@/utils/Api";
import { SubStatusApiList } from "../types/FabricanteTypes";

class SubStatusService {
  list = () => {
    return apiBaseContratoQuery<SubStatusApiList[]>({
      url: "/contrato/subStatus",
      method: "GET",
    });
  };
}

export default new SubStatusService();
