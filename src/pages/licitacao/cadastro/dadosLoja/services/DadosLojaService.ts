import {
    apiBaseimportacaoProdutosConcorrentesQuery,   
    apiBaseimportacaoProdutosConcorrenteMutation
} from "@/utils/Api";
import { DadosLojaApiList } from "../types/DadosLojaTypes";
class DadosLojaService {
  listConcorrentesProdutos = (params?: Record<string, any>) => {
      return apiBaseimportacaoProdutosConcorrentesQuery<any>({
        url: "/concorrenteProduto",
      method: "GET",
      params,
    });
    };    



    deleteConcorrentesProdutos = (id: string) => {
        return apiBaseimportacaoProdutosConcorrentesQuery<DadosLojaApiList>({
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


 }

export default new DadosLojaService();
