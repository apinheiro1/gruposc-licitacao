import { apiBaseLicitacoesQuery } from '@/utils/Api';
import { removeUndefined } from '@/hooks/RemoveUndefinedParams'
import { ChecklistGetParams } from '../types/ChecklistTypes'

class RelatorioSimplificadoService {
  excelSimplificado = (params: ChecklistGetParams) => {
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
