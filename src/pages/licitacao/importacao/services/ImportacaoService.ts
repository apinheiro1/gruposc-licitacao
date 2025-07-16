import {
    apiBaseimportacaoProdutosConcorrentesQuery,
    apiBaseimportacaoConcorrentesQuery
} from "@/utils/Api";
import { downloadBlobFile } from '@/utils/downloadBlobFile'


class ImportacaoService {
  listConcorrentesProdutos = (params?: Record<string, any>) => {
      return apiBaseimportacaoProdutosConcorrentesQuery<any>({
        url: "/concorrenteProduto",
      method: "GET",
      params,
    });
    };    

    listConcorrentes = (params?: Record<string, any>) => {
      return apiBaseimportacaoProdutosConcorrentesQuery<any>({
        url: "/concorrente",
      method: "GET",
      params,
    });
    };

    }

export default new ImportacaoService();
