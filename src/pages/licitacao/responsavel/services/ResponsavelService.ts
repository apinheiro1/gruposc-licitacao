import {    
    apiBaseanalistaResponsavelMutation,
    apiBaseanalistaResponsavelQuery
} from "@/utils/Api";
import { downloadBlobFile } from '@/utils/downloadBlobFile'
import { ResponsavelApiList } from "../types/ResponsaveisTypes";

class ImportacaoService {
  listConcorrentesProdutos = (params?: Record<string, any>) => {
      return apiBaseanalistaResponsavelQuery<any>({
          url: "/analistaResponsavel",
      method: "GET",
      params,
    });
    };  

    deleteConcorrentesProdutos = (id: string) => {
        return apiBaseanalistaResponsavelQuery<ResponsavelApiList>({
            url: `/analistaResponsavel/${id}/1`,
            method: "DELETE",
        })
    };

    createConcorrentesProdutos = (data?: any) => {
        return apiBaseanalistaResponsavelMutation<any>({
            url: "/analistaResponsavel",
            method: "POST",
            data,
        })
    };

    updateConcorrentesProdutos = (data?: any) => {
       
        return apiBaseanalistaResponsavelMutation<any>({
            url: `/analistaResponsavel/${data.id}`,
            method: "PUT",
            data,
        })
    }; 


 }

export default new ImportacaoService();
