import {    
    apiBasesignatarioMutation,
    apiBasesignatarioQuery
} from "@/utils/Api";



class AnalistaService {
  list = (params?: Record<string, any>) => {
      return apiBasesignatarioQuery<any>({
          url: "/signatario",
      method: "GET",
      params,
    });
    }; 

    create = (data?: any) => {
        return apiBasesignatarioMutation<any>({
            url: "/signatario",
            method: "POST",
            data,
        })
    };

    update = (data?: any) => {
       
        return apiBasesignatarioMutation<any>({
            url: `/signatario/${data.cpf}`,
            method: "PUT",
            data,
        })
    }; 


 }

export default new AnalistaService();
