import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { EmpenhoHistoricoItem } from "../types/EmpenhoHistoricoItemTypes"
import { ResponseHasNextType } from '@/globalTypes/ResponseTypes'
import { EmpenhoParams } from '../types/LogAprovarEmpenhoTypes'

export interface EmpenhoListaAnexo {
  contratoLicitacaoId: string;
  empenhoCodigoId: string;
  clienteId: number;
  estabelecimentoId: string;
  tipoPedidoId: string;
  clienteIdFaturamento: number;
  contratoLicitacaoSeq: number;
  empenhoDoctoSeq: number;
  empenhoDoctoNomeArquivo: string;
  empenhoDoctoExtensao: string;
  empenhoDoctoDataInclusao: string;
  usuarioId: string;
}


class LogAprovarEmpenhoService {
  listDataUser = (params?: Partial<EmpenhoParams>) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<EmpenhoParams>>({
      url: "/aprovar-empenhos/historico-aprovacao/detalhe",
      method: "GET",
      params,
    })
  };

  listDataFiles = (params?: Partial<EmpenhoParams>) => {
    return apiBaseAprovarEmpenhoQuery<ResponseHasNextType<EmpenhoParams>>({
      url: "/aprovar-empenhos/anexos-aprovacao/listar",
      method: "GET",
      params,
    })
  };

  downloadDataFile = (params?: Partial<EmpenhoListaAnexo>): Promise<Blob> => {
    return apiBaseAprovarEmpenhoQuery<Blob>({
      url: "/aprovar-empenhos/anexos-aprovacao/download",
      method: "GET",
      params,
      responseType: "blob",
    })

  };
}

export default new LogAprovarEmpenhoService();
