import {
    apiBasedadosLojaQuery,   
    apiBasedadosLojaMutation
} from "@/utils/Api";
import {Estabelecimento, PagedResult, Uf} from "../types/DadosLojaTypes";

class DadosLojaService {
    list = (params?: Record<string, any>) => {
        return apiBasedadosLojaQuery<any>({
            url: "/dadosLoja/pesquisar",
            method: "GET",
            params,
        });
    };

    listDadosBancario = (params?: Record<string, any>) => {
        return apiBasedadosLojaQuery<any>({
            url: "/dadosLoja/carrega-dados-bancarios-loja",
            method: "GET",
            params,
        });
    };


    delete = (data?: any) => {
        return apiBasedadosLojaQuery<any>({
            url: `/dadosLoja/remover-proposta-dados-bancarios-loja`,
            method: "DELETE",
            data
        })
    };

    createDadosBancario = (data?: any) => {
        return apiBasedadosLojaQuery<any>({
            url: "/dadosLoja/adicionar-proposta-dados-bancarios-loja",
            method: "POST",
            data,
        })
    };

    update = (data?: any) => {
        return apiBasedadosLojaMutation<any>({
            url: `/dadosLoja/atualiza-proposta-dados-bancarios-loja`,
            method: "PUT",
            data,
        })
    };

    listUf = () => {
        return apiBasedadosLojaQuery<PagedResult<Uf>>({
            url: "/dadosLoja/uf",
            method: "GET",
        })
    };

    listEstabelecimento = (params: any) => {
        return apiBasedadosLojaQuery<PagedResult<Estabelecimento>>({
            url: "dadosLoja/estabelecimento",
            method: "GET",
            params
        })
    };


    

 }

export default new DadosLojaService();
