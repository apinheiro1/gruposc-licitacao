import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'
import { apiBaseAprovarEmpenhoQuery } from '@/utils/Api'
import { ContratosClienteFaturamentoApiList } from '../types/ContratosClienteFaturamentoTypes'
import { EmpenhoQuery } from '../types/EmpenhoTypes'
import { EmpenhosContratoItemApiList } from '../types/EmpenhosContratoItemTypes'
import { EmpenhosHistoricoApiList } from '../types/EmpenhosHistoricoTypes'
import { downloadBlobFile } from '@/utils/downloadBlobFile'
import { ExportarPageSize } from '@/constants/ExportarConstants'

class EmpenhosService {
  list = (params) => {
    return apiBaseAprovarEmpenhoQuery<any>({
      url: '/empenhos',
      method: 'GET',
      params,
    });
  };
  export = async (params) => {
    const response = await apiBaseAprovarEmpenhoQuery<Blob>({
      url: '/relatorio-empenhos',
      method: 'GET',
      params: {
        ...params,
        pageSize: 99999999,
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
}

export default new EmpenhosService();
