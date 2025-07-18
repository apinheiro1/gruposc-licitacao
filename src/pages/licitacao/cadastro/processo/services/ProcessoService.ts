import {    
    apiBaseresponsavelProcessoMutation,
    apiBaseresponsavelProcessoQuery
} from "@/utils/Api";


class ProcessoService {
  list = (params?: Record<string, any>) => {
      return apiBaseresponsavelProcessoQuery<any>({
          url: "/ResponsaveisProcesso",
      method: "GET",
      params,
    });
    }; 

    create = (data?: any) => {
        return apiBaseresponsavelProcessoMutation<any>({
            url: "/ResponsaveisProcesso",
            method: "POST",
            data,
        })
    };

    update = (data?: any) => {
       
        return apiBaseresponsavelProcessoMutation<any>({
            url: `/ResponsaveisProcesso/${data.cpf}`,
            method: "PUT",
            data,
        })
    }; 


 }

export default new ProcessoService();
