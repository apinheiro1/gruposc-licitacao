import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
//import { AprovadoresContratoApiList } from "../types/AprovadoresContratoTypes";
//import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'

class AprovadoresEmpenhoService {
  listNaoSelecionados = () => {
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
        {
          selecionado: false,
          codigo: 14,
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
          codigo: 33,
          nome: "nome",
          tipoUsuario: "tipoUsuario",
        },
        {
          selecionado: false,
          codigo: 44,
          nome: "nome",
          tipoUsuario: "tipoUsuario",
        },
      ],
      hasNextPage: 55,
      pageNumber: 1,
      pageSize: 2,
    });
  };
}

export default new AprovadoresEmpenhoService();
