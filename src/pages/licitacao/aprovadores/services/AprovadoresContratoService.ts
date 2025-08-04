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

  adicionarAprovadores = (params: any) => {
    return apiBaseAprovadoresContratoQuery<ResponseHasNextType<AprovadoresContratoApiList[]>>({
      url: '/contrato/licitacoes/adicionar-registro',
      method: "POST",
      data: params
    })
  }
  
  removerAprovadores = (params: any) => {
    return apiBaseAprovadoresContratoQuery<ResponseHasNextType<AprovadoresContratoApiList[]>>({
      url: '/contrato/licitacoes/remover-registro',
      method: "POST",
      data: params
    })
  }
}

export default new AprovadoresContratoService();
