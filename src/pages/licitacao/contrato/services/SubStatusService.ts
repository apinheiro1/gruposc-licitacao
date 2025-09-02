import { apiBaseContratoQuery } from "@/utils/Api";
import { FabricanteApiList } from "../types/FabricanteTypes";

class SubStatusService {
  list = () => {
    return apiBaseContratoQuery<FabricanteApiList[]>({
      url: "/subStatus",
      method: "GET",
    });
  };
}

export default new SubStatusService();
