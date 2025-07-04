import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'
//import { EmpenhosContratoItemApiList } from "../types/EmpenhosContratoItemTypes";

class EmpenhosContratoItemService {
  list = (params) => {
   /* return apiBaseAprovarEmpenhoQuery<any>({
      url: "/MUDAR",
      method: "GET",
      params,
    }) */

      return Promise.resolve({
        data: [
          {
            itemCodigo: "ABC123",
            itemDescricao: "Produto Teste",
            fabricanteNome: "Laboratório X",
            quantidade: 10,
            saldo: 5,
            valorUnitario: 12.5,
            valorUnitarioComDesconto: 11.0,
            valorTotal: 110,
            notaFiscalDevolucao: "NF123456",
            previsaoEntrega: "2025-07-10",
          },
        ],
        hasNextPage: false,
        pageNumber: 1,
        pageSize: 2,
      });
  };
}

export default new EmpenhosContratoItemService();
