import {    
    apiBaseanalistaResponsavelMutation,
    apiBaseanalistaResponsavelQuery
} from "@/utils/Api";



class AnalistaService {
  list = (params?: Record<string, any>) => {
      return apiBaseanalistaResponsavelQuery<any>({
          url: "/analistaResponsavel",
      method: "GET",
      params,
    });
    }; 

    create = (data?: any) => {
        return apiBaseanalistaResponsavelMutation<any>({
            url: "/analistaResponsavel",
            method: "POST",
            data,
        })
    };

    update = (data?: any) => {
       
        return apiBaseanalistaResponsavelMutation<any>({
            url: `/analistaResponsavel/${data.cpf}`,
            method: "PUT",
            data,
        })
    }; 


 }

export default new AnalistaService();
