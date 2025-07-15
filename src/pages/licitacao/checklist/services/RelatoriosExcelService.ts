import { apiBaseLicitacoesQuery } from '@/utils/Api';
import { RelatorioSimplificadoApiExcelSimplificado } from '../types/RelatorioSimplificadoTypes';
import { removeUndefined } from '@/hooks/RemoveUndefinedParams'

class RelatorioSimplificadoService {
  excelSimplificado = (params: RelatorioSimplificadoApiExcelSimplificado) => {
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
