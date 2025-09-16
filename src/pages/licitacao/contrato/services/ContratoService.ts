import {
  apiBaseLicitacoesMutation,
  apiBaseLicitacoesQuery,
  apiBaseContratoQuery,
  apiBaseContratoMutation,
} from "@/utils/Api";
import {
  ContratoApiList,
  ChecklistGetApi,
  ContratoGetParams,
  ContratoStatusApiList,
  ContratoUfApiList,
  ContratoHistoricoApiList,
  ContratoDecisaoApiParams,
  ContratoApi,
} from "../types/ContratoTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { removeUndefined } from "@/hooks/RemoveUndefinedParams";
import { ClienteEnderecoApi } from "../types/ClienteTypes";

class ContratoService {
  list = (params?: ContratoGetParams) => {
    const cleanedParams = removeUndefined(params ?? {});
    return apiBaseContratoQuery<ResponseHasNextType<ContratoApiList>>({
      url: "/contrato/getContratoByFiltro",
      method: "GET",
      params: cleanedParams,
    });
  };

  getById = (id: number | string) => {
    return apiBaseContratoQuery<ContratoApi>({
      url: "/contrato/dados-contrato",
      method: "GET",
      params: {
        contratoLicitacaoSeq: Number(id),
      },
    });
  };

  create = (data?: any) => {
    return apiBaseContratoMutation<any>({
      url: "/contrato/licitacoes/adicionar-contrato",
      method: "POST",
      data,
    });
  };

  delete = (id: string) => {
    return apiBaseLicitacoesQuery<ChecklistGetApi>({
      url: `/registros/${id}`,
      method: "DELETE",
    });
  };

  getChecklist = (id: string) => {
    return apiBaseLicitacoesQuery<ChecklistGetApi>({
      url: `/registros/${id}`,
      method: "GET",
    });
  };

  listStatus = () => {
    return apiBaseContratoQuery<ContratoStatusApiList[]>({
      url: "/status",
      method: "GET",
    });
  };

  listUf = () => {
    return apiBaseContratoQuery<ContratoUfApiList[]>({
      url: "/uf/uf",
      method: "GET",
    });
  };

  getHistorico = (id: number) => {
    return apiBaseContratoQuery<ContratoHistoricoApiList[]>({
      url: `/contrato/licitacoes/historico`,
      method: "GET",
      params: {
        contratoLicitacaoSeq: id,
      },
    });
  };

  buscaEnderecoVinculado = (clienteIds: number[]) => {
    return apiBaseContratoQuery<ClienteEnderecoApi[]>({
      url: `/contrato/licitacoes/buscaEnderecoVinculado`,
      method: "GET",
      params: {
        idsEnderecos: clienteIds.join(","),
      },
    });
  };

  enviarDecisao = (data: ContratoDecisaoApiParams) => {
    return apiBaseContratoMutation<any>({
      url: `/contrato/licitacoes/aprovar-reprovar-cancelar-contrato`,
      method: "POST",
      data,
    });
  };
}

export default new ContratoService();
