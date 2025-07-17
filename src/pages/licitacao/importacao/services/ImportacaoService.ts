import {
    apiBaseimportacaoProdutosConcorrentesQuery,
    apiBaseimportacaoConcorrentesQuery,
    apiBaseimportacaoProdutosConcorrenteMutation
} from "@/utils/Api";
import { downloadBlobFile } from '@/utils/downloadBlobFile'
import { ProdutoConcorrenteApiList} from "../types/ProdutosConcorrenteTypes";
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

    delete = (id: string) => {
        return apiBaseimportacaoProdutosConcorrentesQuery<ProdutoConcorrenteApiList>({
            url: `/concorrenteProduto/${id}/1`,
            method: "DELETE",
        })
    };

    create = (data?: any) => {
        return apiBaseimportacaoProdutosConcorrenteMutation<any>({
            url: "/concorrenteProduto",
            method: "POST",
            data,
        })
    };

    update = (data?: any) => {
       
        return apiBaseimportacaoProdutosConcorrenteMutation<any>({
            url: `/concorrenteProduto/${data.id}`,
            method: "PUT",
            data,
        })
    };


 }

export default new ImportacaoService();
