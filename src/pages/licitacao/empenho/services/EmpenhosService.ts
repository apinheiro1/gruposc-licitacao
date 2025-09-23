import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'
import { removeUndefined } from '@/hooks/RemoveUndefinedParams'
import { apiBaseAprovarEmpenhoQuery } from '@/utils/Api'
import { downloadBlobFile } from '@/utils/downloadBlobFile'
import { ContratosClienteFaturamentoApiList } from '../types/ContratosClienteFaturamentoTypes'
import { EmpenhoQuery, EmpenhoRequestAprovadorEmpenho, EmpenhoGetParams } from '../types/EmpenhoTypes'
import { EmpenhosContratoItemApiList } from '../types/EmpenhosContratoItemTypes'
import { EmpenhosHistoricoApiList } from '../types/EmpenhosHistoricoTypes'
import { TravarItemPayload } from '../types/TravaItemPayload'

class EmpenhosService {
  list = (params?: Partial<EmpenhoGetParams>) => {
    const cleanedParams = removeUndefined(params ?? {});
    return apiBaseAprovarEmpenhoQuery<any>({
      url: '/empenhos',
      method: 'GET',
      params: cleanedParams,
    });
  };
  export = async (params) => {
    const response = await apiBaseAprovarEmpenhoQuery<Blob>({
      url: '/relatorio-empenhos',
      method: 'GET',
      responseType: 'blob',
      params: {
        ...params,
        pageSize: 99999999,
        exportarComo: 'Excel',
      },
    });

    downloadBlobFile(
      response as BlobPart,
      'Relatorio_Empenhos.xlsx',
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
  };
  getAllHistorico = (params: EmpenhoQuery) => {
    return apiBaseAprovarEmpenhoQuery<
      ResponseHasNextType<EmpenhosHistoricoApiList[]>
    >({
      url: '/get-all-historico',
      method: 'GET',
      params,
    });
  };
  itensContratoVinculo = (params) => {
    return apiBaseAprovarEmpenhoQuery<
      ResponseHasNextType<EmpenhosContratoItemApiList>
    >({
      url: '/itens-contrato-para-vinculo',
      method: 'GET',
      params,
    });
  };
  itensContratoVinculoExcel = (params) => {
      const cleanedParams = removeUndefined(params ?? {});
      return apiBaseAprovarEmpenhoQuery<Blob>({
        url: '/itens-contrato-para-vinculo',
        method: 'GET',
        params: cleanedParams,
        responseType: 'blob',
    });
  };
  pesquisaEmpenhoGrade = (params: EmpenhoQuery) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<any>>({
      url: '/pesquisa-ordem-compra',
      method: 'GET',
      params,
    });
  };
  selecionarItensDoEmpenho = (params) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<any>>({
      url: '/selecionar-itens-empenho',
      method: 'GET',
      params,
    });
  };
  selecionarItensEmpenho = (params) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<any>>({
      url: '/detalhar-dados-empenho',
      method: 'GET',
      params,
    });
  };
  detalharItensEmpenho = (params) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<any>>({
      url: '/detalhar-itens-empenho',
      method: 'GET',
      params,
    });
  };
  pedidosVinculado = (params) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<any>>({
      url: '/pedidos-vinculados',
      method: 'GET',
      params,
    });
  };
  deleteGradeItem = (params) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<any>>({
      url: '/delete-grade-item',
      method: 'DELETE',
      params,
    })
  }
  cnpjFaturamento = (params: any) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<ContratosClienteFaturamentoApiList>>({
      url: "/contratos-cliente-faturamento",
      method: "GET",
      params
    })
  };
  carregaDadosAnexoContrato = (params) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<any>>({
      url: '/carrega-dados-anexo-contrato',
      method: 'GET',
      params,
    });
  };
  travarItem = (item: TravarItemPayload) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<any>>({
      url: '/aprovar-empenhos/travar-item',
      method: 'POST',
      data: item,
    });
  };
  carregaDadosAnexoEmpenho = (params) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<any>>({
      url: '/carrega-dados-anexo-empenho',
      method: 'GET',
      params,
    });
  };
  cancelar = (params) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<any>>({
      url: '/cancelar',
      method: 'POST',
      data: params,
    });
  };
  aprovadorEmpenho = (item) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<EmpenhoRequestAprovadorEmpenho>>({
      url: '/aprovar-empenhos/aprovar-item-grade',
      method: 'PUT',
      data: item,
    });
  };
}

export default new EmpenhosService();
