import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { AprovadoresContratoApiList } from "./AprovadoresContratoService";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";

class AprovadoresEmpenhoService {
  listarTipoUsuario = () => {
    return apiBaseAprovarEmpenhoQuery<
      ResponseHasNextType<AprovadoresContratoApiList[]>
    >({
      url: "/aprovar-empenhos/listar-tipo-usuario",
      method: "GET",
    });
  }

  listarAprovadores = (params: any) => {
    return apiBaseAprovarEmpenhoQuery<
      ResponseHasNextType<AprovadoresContratoApiList[]>
    >({
      url: "/aprovar-empenhos/listar-aprovadores",
      method: "GET",
      params,
    });
  };

  adicionarAprovadores = (params: { usuarioId: string }) => {
    return apiBaseAprovarEmpenhoQuery<
      ResponseHasNextType<AprovadoresContratoApiList[]>
    >({
      url: "/aprovar-empenhos/adicionar-aprovador",
      method: "POST",
      data: params,
    });
  };

  removerAprovadores = (params: { usuarioId: string }) => {
    return apiBaseAprovarEmpenhoQuery<
      ResponseHasNextType<AprovadoresContratoApiList[]>
    >({
      url: "/aprovar-empenhos/remover-aprovador",
      method: "DELETE",
      data: params,
    });
  };
}

export default new AprovadoresEmpenhoService();
