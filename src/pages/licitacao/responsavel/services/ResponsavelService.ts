import {
    apiBaseimportacaoProdutosConcorrentesQuery, 
    apiBaseimportacaoProdutosConcorrenteMutation
} from "@/utils/Api";
import { downloadBlobFile } from '@/utils/downloadBlobFile'
import { ResponsavelApiList } from "../types/ResponsaveisTypes";

class ImportacaoService {
  listConcorrentesProdutos = (params?: Record<string, any>) => {
      return apiBaseimportacaoProdutosConcorrentesQuery<any>({
        url: "/concorrenteProduto",
      method: "GET",
      params,
    });
    };   

 

    deleteConcorrentesProdutos = (id: string) => {
        return apiBaseimportacaoProdutosConcorrentesQuery<ResponsavelApiList>({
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

export default new ImportacaoService();
