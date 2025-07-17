import {
    apiBaseimportacaoProdutosConcorrentesQuery,
    apiBaseimportacaoConcorrentesQuery,
    apiBaseimportacaoConcorrenteMutation,
    apiBaseimportacaoProdutosConcorrenteMutation
} from "@/utils/Api";
import { downloadBlobFile } from '@/utils/downloadBlobFile'
import { ProdutoConcorrenteApiList } from "../types/ProdutosConcorrenteTypes";
import { ConcorrenteApiList } from "../types/ConcorrenteTypes";
class ImportacaoService {
  listConcorrentesProdutos = (params?: Record<string, any>) => {
      return apiBaseimportacaoProdutosConcorrentesQuery<any>({
        url: "/concorrenteProduto",
      method: "GET",
      params,
    });
    };    

    listConcorrentes = (params?: Record<string, any>) => {
        return apiBaseimportacaoConcorrentesQuery<any>({
        url: "/concorrente",
      method: "GET",
      params,
    });
    };

    deleteConcorrentesProdutos = (id: string) => {
        return apiBaseimportacaoProdutosConcorrentesQuery<ProdutoConcorrenteApiList>({
            url: `/concorrenteProduto/${id}/1`,
            method: "DELETE",
        })
    };

    createConcorrentesProdutos = (data?: any) => {
        return apiBaseimportacaoProdutosConcorrenteMutation<any>({
            url: "/concorrenteProduto",
            method: "POST",
            data,
        })
    };

    updateConcorrentesProdutos = (data?: any) => {
       
        return apiBaseimportacaoProdutosConcorrenteMutation<any>({
            url: `/concorrenteProduto/${data.id}`,
            method: "PUT",
            data,
        })
    };



    deleteConcorrentes = (id: string) => {
        return apiBaseimportacaoConcorrenteMutation<ConcorrenteApiList>({
            url: `/concorrente/${id}/1`,
            method: "DELETE",
        })
    };

    createConcorrentes = (data?: any) => {
        return apiBaseimportacaoConcorrenteMutation<any>({
            url: "/concorrente",
            method: "POST",
            data,
        })
    };

    updateConcorrentes = (data?: any) => {

        return apiBaseimportacaoConcorrenteMutation<any>({
            url: `/concorrente/${data.id}`,
            method: "PUT",
            data,
        })
    };


 }

export default new ImportacaoService();
