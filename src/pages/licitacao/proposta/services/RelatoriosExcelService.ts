import { apiBaseLicitacoesQuery } from '@/utils/Api';
import { removeUndefined } from '@/hooks/RemoveUndefinedParams'
import { PropostaGetParams } from '../types/PropostaTypes'

class RelatorioSimplificadoService {
  excelSimplificado = (params: PropostaGetParams) => {
    const cleanedParams = removeUndefined(params ?? {});
    return apiBaseLicitacoesQuery<Blob>({
      url: '/relatorio-simplificado',
      method: 'GET',
      params: cleanedParams,
      responseType: 'blob',
    });
  };
}

export default new RelatorioSimplificadoService();
