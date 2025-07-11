import {
  apiBaseAprovarEmpenhoQuery,
} from "@/utils/Api";
import { AprovarEmpenhoApiList } from "../types/AprovarEmpenhoTypes";
import { downloadBlobFile } from '@/utils/downloadBlobFile'

class AprovarEmpenhoService {
  list = (params?: Record<string, any>) => {
    return apiBaseAprovarEmpenhoQuery<any>({
      url: '/aprovar-empenhos/aprovacoes',
      method: 'GET',
      params,
    });
  };

  downloadExcel = async (params?: Record<string, any>) => {
    const data = await apiBaseAprovarEmpenhoQuery<Blob>({
      url: '/aprovar-empenhos/exportar',
      method: 'GET',
      responseType: 'blob',
      params: {
        ...params,
        exportarComo: 'Excel',
      },
    });

    downloadBlobFile(
      data as BlobPart,
      `aprovacao-empenhos.xlsx`,
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
  };

  confirmApprove = (body?: Record<string, any>) => {
    return apiBaseAprovarEmpenhoQuery<any>({
      url: '/aprovar-empenhos/aprovar-item',
      method: 'POST',
      data: body,
    });
  };
}

export default new AprovarEmpenhoService();
