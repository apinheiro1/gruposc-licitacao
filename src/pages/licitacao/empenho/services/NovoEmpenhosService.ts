import { apiBaseAprovarEmpenhoQuery, apiBaseimportacaoProdutosConcorrentesMutation } from '@/utils/Api'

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
      url: '/contrato-licitacao/carrega-contratos-licitacao-documentos',
      method: 'GET',
      params: params,
    });
  };
  reenvioOrdemCompra = (data) => {
    return apiBaseimportacaoProdutosConcorrentesMutation<any>({
      url: '/reenvio-ordem-compra',
      method: 'POST',
      data: data,
    });
  };
}

export default new NovoEmpenhosService();
