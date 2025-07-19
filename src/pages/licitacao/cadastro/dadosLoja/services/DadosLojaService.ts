import {
    apiBasedadosLojaQuery,   
    apiBasedadosLojaMutation
} from "@/utils/Api";
import { DadosLojaApiList } from "../types/DadosLojaTypes";
class DadosLojaService {
  listConcorrentesProdutos = (params?: Record<string, any>) => {
      return apiBasedadosLojaQuery<any>({
          url: "/dadosLoja/pesquisar",
      method: "GET",
      params,
    });
    };    



    deleteConcorrentesProdutos = (id: string) => {
        return apiBasedadosLojaQuery<DadosLojaApiList>({
            url: `/dadosLoja/${id}/1`,
            method: "DELETE",
        })
    };

    createConcorrentesProdutos = (data?: any) => {
        return apiBasedadosLojaQuery<any>({
            url: "/dadosLoja",
            method: "POST",
            data,
        })
    };

    updateConcorrentesProdutos = (data?: any) => {        
        return apiBasedadosLojaMutation<any>({
            url: `/dadosLoja/${data.id}`,
            method: "PUT",
            data,
        })
    };


 }

export default new DadosLojaService();
