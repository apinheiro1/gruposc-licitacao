import { apiBaseLicitacoesQuery } from "@/utils/Api";

class AliquotaService {
    list = (uf: string) => {
      return apiBaseLicitacoesQuery<number>({
        url: `/clientes/${uf}/aliquota`,
        method: "GET",
      });
    };
  }


export default new AliquotaService();
