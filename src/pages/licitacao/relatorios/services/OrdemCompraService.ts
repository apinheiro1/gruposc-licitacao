import {
    apiBaseOrdemCompraQuery,
  apiBaseLicitacoesQuery,
} from "@/utils/Api";
import { downloadBlobFile } from '@/utils/downloadBlobFile'

class OrdemCompraService {
  list = (params?: Record<string, any>) => {
      return apiBaseOrdemCompraQuery<any>({
        url: "/relatorio-ordem-compra",
      method: "GET",
      params,
    });
  };

  downloadExcel = async (params?: Record<string, any>) => {
      const data = await apiBaseOrdemCompraQuery<Blob>({
      url: "/aprovar-empenhos/exportar",
      method: "GET",
      responseType: "blob",
      params: {
        ...params,
        exportarComo: "Excel",
      },
    });

    downloadBlobFile(
      data as BlobPart,
      `aprovacao-empenhos.xlsx`,
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
  };


  confirmApprove = (params?: Record<string, any>) => {
      return apiBaseOrdemCompraQuery<any>({
      url: "/aprovar-empenhos/aprovacao-itens",
      method: "POST",
      params,
    });
  };
}

export default new OrdemCompraService();
