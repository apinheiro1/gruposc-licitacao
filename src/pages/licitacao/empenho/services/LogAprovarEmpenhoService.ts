class LogAprovarEmpenhoService {
  list = () => {
   return Promise.resolve({
      data: [
        {
          empenhoHistoricoId: 0,
          usuarioId: 'MATHLIMA',
          aproFinDataAprovacao: new Date('2025-06-20T19:23:43.213Z'),
          status: 'APROVADO',
          motivo: 'APROVADO COM FICHA'
        },
      ],
      hasNextPage: false,
      pageNumber: 1,
      pageSize: 2,
    });
  };
}

export default new LogAprovarEmpenhoService();
