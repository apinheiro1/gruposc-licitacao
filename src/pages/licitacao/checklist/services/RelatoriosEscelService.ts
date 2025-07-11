import { apiBaseLicitacoesQuery } from '@/utils/Api';
import { RelatorioSimplificadoApiExcelSimplificado } from '../types/RelatorioSimplificadoTypes';

class RelatorioSimplificadoService {
  excelSimplificado = (params: RelatorioSimplificadoApiExcelSimplificado) => {
    console.log('params:', params)
    return apiBaseLicitacoesQuery<Blob>({
      url: '/relatorio-simplificado',
      method: 'GET',
      params,
      responseType: 'blob',
    });
  };
}

export default new RelatorioSimplificadoService();
