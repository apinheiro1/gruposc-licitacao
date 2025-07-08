import { apiBaseLicitacoesMutation, apiBaseLicitacoesQuery, licitacaoApi } from "@/utils/Api";
//import { ImportacaoDadosAdicionaisItensApiList, ImportacaoDadosAdicionaisItensGetApi, ImportacaoDadosAdicionaisItensGetParams } from "../types/ImportacaoDadosAdicionaisItensTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";

class ImportacaoDadosAdicionaisItens {
  list = () => {
    /*return apiBaseLicitacoesQuery<ResponseHasNextType<ImportacaoDadosAdicionaisItensApiList>>({
      url: "/registros-timeline",
      method: "GET",
    })*/

      return Promise.resolve({
        data: [
          {
            itemId: 123,
            nomeProduto: 'Dipirona',
            rms: '123456',
            codGGREM: '987654',
            validade: '2025-12-31',
            procedencia: 'Importado',
            fabricante: 'Farmacêutica XYZ',
            usuario: 'joao.silva',
            dataCriacao: '2024-07-08T10:00:00Z',
          },
        ],
        hasNextPage: false,
        pageNumber: 1,
        pageSize: 2,
      });
  };
}

export default new ImportacaoDadosAdicionaisItens();
