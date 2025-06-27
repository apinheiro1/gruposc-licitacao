class EmpenhoService {
  list = () => {
    // return apiBaseAprovarEmpenhoQuery<any>({
    //   url: "/seleciona",
    //   method: "GET",
    // })

    return Promise.resolve({
      data: [
        {
          dataInicio: new Date("2025-03-01T00:00:00Z"),
          dataFim: new Date("2025-03-01T00:00:00Z"),

          contratoLicitacaoId: "CL456",
          empenhoCodigoId: "EMPN123",
          clienteId: 789,
          estabelecimentoId: "EST01",
          tipoPedidoId: "TP01",
          usuarioId: "USR123",

          EmpenhoStatusIds: [],
          EmpenhoSituacoes: [],

          clienteRazaoSocial: "Empresa Exemplo LTDA",
          clienteCNPJ: "",
          ordemCompraNumero: "OC789",

          fabricanteIds: [],
          itemIds: [],
          clienteIdsERP: [],
          representanteIds: [],
          modalidadeIds: [],
          ufsFaturamento: [],
        },
      ],
      hasNextPage: false,
      pageNumber: 1,
      pageSize: 2,
    });
  };
}

export default new EmpenhoService();
