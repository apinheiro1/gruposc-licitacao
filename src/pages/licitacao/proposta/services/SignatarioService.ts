import { apiBasePropostaQuery } from "@/utils/Api";
import { SignatarioApiList } from "../types/SignatarioTypes";

class SignatarioService {
  list = () => {
    return apiBasePropostaQuery<SignatarioApiList[]>({
      url: "/proposta/GetAllSignatario",
      method: "GET",
    });
  };
}

export default new SignatarioService();
