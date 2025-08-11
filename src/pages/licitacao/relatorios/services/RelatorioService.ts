import {
    apiBaseLogempenhoQuery,
    apiBaseOrdemCompraQuery,    
    apiBaseRelatorioLicitacaoQuery
    
} from "@/utils/Api";
import { downloadBlobFile } from '@/utils/downloadBlobFile'
import { StatusApiList } from "../types/StatusTypes";
import { ExportarPageSize } from "@/constants/ExportarConstants";

class RelatorioService {
  list = (params?: Record<string, any>) => {
      return apiBaseOrdemCompraQuery<any>({
        url: "/relatorio-ordem-compra",
      method: "GET",
      params,
    });
    };

    listLog = (params?: Record<string, any>) => {
        return apiBaseLogempenhoQuery<any>({
            url: "/relatorio-licitacao-empenho/pesquisa",
            method: "GET",
            params,
        });
    };

    listLogGrade = (params?: Record<string, any>) => {
        return apiBaseLogempenhoQuery<any>({
            url: "/relatorio-licitacao-empenho/pesquisa-grade",
            method: "GET",
            params,
        });
    };

    listStatusEmpenho = () => {
        return apiBaseLogempenhoQuery<StatusApiList[]>({
            url: "relatorio-licitacao-empenho/status",
            method: "GET",
        })
    };

        listRelLicitacoes = (params?: Record<string, any>) => {
        return apiBaseRelatorioLicitacaoQuery<any>({
            url: "/relatorio-contrato/carrega-contratos-por-filtro",
            method: "GET",
            params,
        });
    };

    downloadExcelRelLicitacoes = async (params?: Record<string, any>) => {
      const data = await apiBaseRelatorioLicitacaoQuery<Blob>({
      url: "/relatorio-contrato/carrega-contratos-por-filtro",
      method: "GET",
      responseType: "blob",
      params: {
        ...params,
        exportarComo: "Excel",
        pageSize: ExportarPageSize,
      },
    });

    downloadBlobFile(
      data as BlobPart,
      `relatorio-contratos.xlsx`,
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
  };

    

  downloadExcelOC = async (params?: Record<string, any>) => {
      const data = await apiBaseOrdemCompraQuery<Blob>({
      url: "/relatorio-ordem-compra",
      method: "GET",
      responseType: "blob",
      params: {
        ...params,
        exportarComo: "Excel",
        pageSize: ExportarPageSize,
      },
    });

    downloadBlobFile(
      data as BlobPart,
      `ordem-compra.xlsx`,
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
  };

downloadExcel = async (params?: Record<string, any>) => {
      const data = await apiBaseLogempenhoQuery<Blob>({
      url: "/relatorio-licitacao-empenho/pesquisa",
      method: "GET",
      responseType: "blob",
      params: {
        ...params,
        exportarComo: "Excel",
        pageSize: ExportarPageSize,
      },
    });

    downloadBlobFile(
      data as BlobPart,
      `ordem-compra.xlsx`,
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
  };
}

export default new RelatorioService();
