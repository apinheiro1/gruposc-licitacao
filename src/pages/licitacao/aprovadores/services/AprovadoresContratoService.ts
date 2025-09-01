import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { apiBaseAprovadoresContratoQuery } from "@/utils/Api";

export type AprovadoresContratoApiList = {
  usuarioId: string;
  usuarioNome: string;
  usuarioLogin: string;
  usuarioTipoDescricao: string;
};
class AprovadoresContratoService {
  listarTipoUsuario = () => {
    return apiBaseAprovadoresContratoQuery<
      ResponseHasNextType<AprovadoresContratoApiList[]>
    >({
      url: "/contrato/licitacoes/listar-tipo-usuario",
      method: "GET",
    });
  };

  listarAprovadores = (params: any) => {
    return apiBaseAprovadoresContratoQuery<
      ResponseHasNextType<AprovadoresContratoApiList[]>
    >({
      url: "/contrato/licitacoes/listar-aprovadores",
      method: "GET",
      params,
    });
  };

  adicionarAprovadores = (params: { usuarioId: string }) => {
    return apiBaseAprovadoresContratoQuery<
      ResponseHasNextType<AprovadoresContratoApiList[]>
    >({
      url: "/contrato/licitacoes/adicionar-aprovador",
      method: "POST",
      data: params,
    });
  };

  removerAprovadores = (params: { usuarioId: string }) => {
    return apiBaseAprovadoresContratoQuery<
      ResponseHasNextType<AprovadoresContratoApiList[]>
    >({
      url: "/contrato/licitacoes/remover-aprovador",
      method: "DELETE",
      data: params,
    });
  };
}

export default new AprovadoresContratoService();
