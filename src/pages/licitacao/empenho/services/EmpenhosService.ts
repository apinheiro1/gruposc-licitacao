import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'
import { apiBaseAprovarEmpenhoQuery } from '@/utils/Api'
import { EmpenhoQuery } from '../types/EmpenhoTypes'
import { EmpenhosContratoItemApiList } from '../types/EmpenhosContratoItemTypes'
import { EmpenhosHistoricoApiList } from '../types/EmpenhosHistoricoTypes'
import { ContratosClienteFaturamentoApiList } from '../types/ContratosClienteFaturamentoTypes'

class EmpenhosService {
  list = (params) => {
    return apiBaseAprovarEmpenhoQuery<any>({
      url: '/empenhos',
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
  cnpjFaturamento = (params: any) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<ContratosClienteFaturamentoApiList>>({
      url: "/contratos-cliente-faturamento",
      method: "GET",
      params
    })
  };
}

export default new EmpenhosService();
