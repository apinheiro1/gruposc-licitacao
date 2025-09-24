import { apiBaseLicitacoesMutation, apiBaseLicitacoesQuery, apiBasePropostaQuery, apiBasePropostaMutation } from "@/utils/Api";
import { PropostaApiList, PropostaNovoApiList, PropostaGetApi, PropostaGetParams, PropostaNovoGetParams,PropostaHistoricoApiList } from "../types/PropostaTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { removeUndefined } from '@/hooks/RemoveUndefinedParams'

class PropostaService {

    listHistorico = (params?: PropostaGetParams) => {
        const cleanedParams = removeUndefined(params ?? {});
        return apiBasePropostaQuery<ResponseHasNextType<PropostaHistoricoApiList>>({
            url: `proposta/${params.propostaId}/historico`,
            method: "GET",
            params: cleanedParams,
        })
    };

    list = (params?: PropostaGetParams) => {
        const cleanedParams = removeUndefined(params ?? {});
        return apiBasePropostaQuery<ResponseHasNextType<PropostaApiList>>({
            url: "/proposta",
            method: "GET",
            params: cleanedParams,
        })
    };

    listNovo = (params?: PropostaNovoGetParams) => {
        const cleanedParams = removeUndefined(params ?? {});
        return apiBasePropostaQuery<ResponseHasNextType<PropostaNovoApiList>>({
            url: "/checklist/nova-proposta",
            method: "GET",
            params: cleanedParams,
        })
    };

    create = (data?: any) => {
        return apiBasePropostaMutation<any>({
            url: `/proposta/${data.propostaId}`,
            method: "PUT",
            data,
        })
    };

    createProposta = (data?: any) => {
        return apiBasePropostaMutation<any>({
            url: `/proposta/${data}`,
            method: "Post",
            data,
        })
    };

    gerarContrato = (contratatoLicitacaoId?: any, contratoLicitacaoVigencia?: any, propostaId?: any) => {
        return apiBasePropostaMutation<any>({
            url: `/proposta/GerarNovoContrato?contratatoLicitacaoId=${contratatoLicitacaoId}&contratoLicitacaoVigencia=${contratoLicitacaoVigencia}&propostaId=${propostaId}`,
            method: "Post"
        })
    };

    atualizarContrato = (data?: any) => {
        return apiBasePropostaMutation<any>({
            url: `/proposta/AtualizarContrato`,
            method: "PUT",
            data,
        })
    };

    delete = (id: number) => {
        return apiBaseLicitacoesQuery<PropostaGetApi>({
            url: `/registros/${id}`,
            method: "DELETE",
        })
    };

    getChecklistProposta = (id: string) => {
        return apiBasePropostaQuery<PropostaGetApi[]>({
            url: `/proposta/${id}/proposta`,
            method: "GET",
        })
    };


    getChecklistPropostaConfirmacao = (id: string) => {
        return apiBasePropostaQuery<PropostaGetApi[]>({
            url: `/proposta/${id}/confirmacao`,
            method: "GET",
        })
    };


    getPropostabyId = (id: string) => {
        return apiBasePropostaQuery<PropostaGetApi>({
            url: `/proposta/${id}`,
            method: "GET",
        })
    };

    gerarExcel = (params?: PropostaGetParams) => {
        const cleanedParams = removeUndefined(params ?? {});
        return apiBasePropostaQuery<Blob>({
            url: "/proposta/relatorio",
            method: "GET",
            params: { ...cleanedParams, pageSize: 10000 },
            responseType: "blob",
        })
    }

    gerarExcelchecklist = (params?: PropostaGetParams) => {
        const cleanedParams = removeUndefined(params ?? {});
        return apiBasePropostaQuery<Blob>({
            url: "/checklist/nova-proposta",
            method: "GET",
            params: { ...cleanedParams, pageSize: 10000 },
            responseType: "blob",
        })
    }

    fetchHtmlFromAPI = (propostaId: number, timbrado: boolean) => {
        return apiBasePropostaQuery<string>({
            url: `/proposta/GetPropostasHtmlAsync?propostaId=${propostaId}&timbrado=${timbrado}`,
            method: "GET",
        });
    };

}

export default new PropostaService();
