import { apiBaseAprovarEmpenhoQuery } from '@/utils/Api'

class NovoEmpenhosService {
  new = () => {
    /*return apiBaseAprovarEmpenhoQuery<any>({
      url: "/empenhos",
      method: "GET",
     })*/

       return Promise.resolve({
          data: [
            {
              TavarItem: true,
              Codigo: 846,
              Descricao: "TYSABRI 20 MG ML FR. AMP. C 15 ML",
              Fabricante: "BIOGEN IDEC BRASIL PROD FARMC LTDA",
              Qtde: "001",
              QtdeLiberada: 1,
              SaldoEmpenho: 0,
              Valor: 7674.00,
              ValorTotal: 7674.00,
              SaldoContrato: "003",
              NFDevolucao: "",
              EnderecoEntrega	: "RUA JOSÉ DE ALENCAR, 1234",
              Status: "Aprovado",
            },
          ],
          hasNextPage: false,
          pageNumber: 1,
          pageSize: 2,
        });
  };
}

export default new NovoEmpenhosService();
