import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { apiBaseAprovadoresContratoQuery, apiBaseAprovarEmpenhoQuery } from "@/utils/Api";

export type AprovadoresContratoApiList = {
  usuarioId: string;
  usuarioNome: string;
  usuarioLogin: string;
  usuarioTipoDescricao: string;
};
class AprovadoresContratoService {
  listarTipoUsuario = () => {
    return apiBaseAprovadoresContratoQuery<ResponseHasNextType<AprovadoresContratoApiList[]>>({
      url: "/contrato/licitacoes/listar-tipo-usuario",
      method: "GET",
    })
  }

  listarAprovadores = (params: any) => {
    return apiBaseAprovadoresContratoQuery<ResponseHasNextType<AprovadoresContratoApiList[]>>({
      url: '/contrato/licitacoes/listar-aprovadores',
      method: "GET",
      params
    })
  }

  listNaoSelecionados = () => {
    return apiBaseAprovadoresContratoQuery<ResponseHasNextType<AprovadoresContratoApiList[]>>({
      url: "/listar-aprovadores",
      method: "GET",
    })

    // return Promise.resolve({
    //   data: [
    //     {
    //       selecionado: false,
    //       codigo: 77,
    //       nome: "nome",
    //       tipoUsuario: "tipoUsuario",
    //     },
    //     {
    //       selecionado: 88,
    //       codigo: 265,
    //       nome: "nome",
    //       tipoUsuario: "tipoUsuario",
    //     },
    //     {
    //       selecionado: 99,
    //       codigo: 56,
    //       nome: "nome",
    //       tipoUsuario: "tipoUsuario",
    //     },
    //   ],
    //   hasNextPage: false,
    //   pageNumber: 1,
    //   pageSize: 2,
    // });
  };

  listSelecionados = () => {
    /*return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<AprovadoresContratoApiList[]>>({
      url: "/get-all-historico",
      method: "GET",
    })*/

    return Promise.resolve({
      data: [
        {
          selecionado: false,
          codigo: 12,
          nome: "nome",
          tipoUsuario: "tipoUsuario",
        },
        {
          selecionado: false,
          codigo: 13,
          nome: "nome",
          tipoUsuario: "tipoUsuario",
        },
      ],
      hasNextPage: false,
      pageNumber: 1,
      pageSize: 2,
    });
  };
}

export default new AprovadoresContratoService();
