import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
//import { AprovadoresContratoApiList } from "../types/AprovadoresContratoTypes";
//import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'

class AprovadoresContratoService {
  listNaoSelecionados = () => {
    /*return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<AprovadoresContratoApiList[]>>({
      url: "/get-all-historico",
      method: "GET",
    })*/

    return Promise.resolve({
      data: [
        {
          selecionado: false,
          codigo: 1235,
          nome: "nome",
          tipoUsuario: "tipoUsuario",
        },
        {
          selecionado: false,
          codigo: 1235,
          nome: "nome",
          tipoUsuario: "tipoUsuario",
        },
        {
          selecionado: false,
          codigo: 1235,
          nome: "nome",
          tipoUsuario: "tipoUsuario",
        },
      ],
      hasNextPage: false,
      pageNumber: 1,
      pageSize: 2,
    });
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
          codigo: 1235,
          nome: "nome",
          tipoUsuario: "tipoUsuario",
        },
        {
          selecionado: false,
          codigo: 1235,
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
