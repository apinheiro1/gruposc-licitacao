import { apiBaseLicitacoesQuery } from '@/utils/Api';
import { removeUndefined } from '@/hooks/RemoveUndefinedParams'
import { ContratoGetParams } from '../types/ContratoTypes'

class RelatorioSimplificadoService {
  excelSimplificado = (params: ContratoGetParams) => {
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
