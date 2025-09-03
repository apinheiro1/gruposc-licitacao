import { PedidosVinculadosParams } from './../empenhoDeLicitacao/form/components/PedidosVinculadosModal';
import { apiBaseAprovarEmpenhoQuery } from '@/utils/Api'

class NovoEmpenhosService {
  salvarEmpenho = (params) => {
    return apiBaseAprovarEmpenhoQuery<any>({
      url: '/salvar-empenho',
      method: 'POST',
      data: params,
      headers: { 'Content-Type': 'application/json' },
    });
  };
  gerarOC = (data: any[]) =>
    apiBaseAprovarEmpenhoQuery({
      url: '/gerar',
      method: 'POST',
      data,
      headers: { 'Content-Type': 'application/json' },
    });

  pedidosVinculados = (params) => {
    return apiBaseAprovarEmpenhoQuery<any>({
      url: '/pedidos-vinculados',
      method: 'GET',
      params: params,
    });
  };
  carregarDadosAnexo = (params) => {
    return apiBaseAprovarEmpenhoQuery<any>({
      url: '/carrega-dados-anexo-contrato',
      method: 'GET',
      params: params,
    });
  };
}

export default new NovoEmpenhosService();
