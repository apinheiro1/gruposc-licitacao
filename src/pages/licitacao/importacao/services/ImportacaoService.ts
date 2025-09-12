import {
    apiBaseimportacaoProdutosConcorrentesQuery,
    apiBaseimportacaoConcorrentesQuery,
    apiBaseimportacaoConcorrenteMutation,
    apiBaseimportacaoProdutosConcorrenteMutation
} from "@/utils/Api";
import { downloadBlobFile } from '@/utils/downloadBlobFile'
import { ProdutoConcorrenteApiList } from "../types/ProdutosConcorrenteTypes";
import { ConcorrenteApiList, ValidarLote } from "../types/ConcorrenteTypes";

const USUARIO_AUTHENTICADO = "JOSE.NETO.EXT";
class ImportacaoService {
  listConcorrentesProdutos = (params?: Record<string, any>) => {
      return apiBaseimportacaoProdutosConcorrentesQuery<any>({
        url: "/concorrenteProduto",
      method: "GET",
      params,
    });
    };

    listConcorrentes = (params?: Record<string, any>) => {
        return apiBaseimportacaoConcorrentesQuery<any>({
        url: "/concorrente",
      method: "GET",
      params,
    });
    };

    deleteConcorrentesProdutos = (id: string) => {
        return apiBaseimportacaoProdutosConcorrentesQuery<ProdutoConcorrenteApiList>({
            url: `/concorrenteProduto/${id}/1`,
            method: "DELETE",
        })
    };

    createConcorrentesProdutos = (data?: any) => {
        return apiBaseimportacaoProdutosConcorrenteMutation<any>({
            url: `/concorrenteProduto/lote/${USUARIO_AUTHENTICADO}`,
            method: "POST",
            data: [data],
        })
    };

    updateConcorrentesProdutos = (data?: any) => {
        return apiBaseimportacaoProdutosConcorrenteMutation<any>({
            url: `/concorrenteProduto/${data.id}/${USUARIO_AUTHENTICADO}`,
            method: "PUT",
            data,
        })
    };

    deleteConcorrentes = (id: string) => {
        return apiBaseimportacaoConcorrenteMutation<ConcorrenteApiList>({
            url: `/concorrente/${id}/1`,
            method: "DELETE",
        })
    };

    createConcorrentes = (data?: any) => {
        return apiBaseimportacaoConcorrenteMutation<any>({
            url: "/concorrente",
            method: "POST",
            data,
        })
    };

    updateConcorrentes = (data?: any) => {
        return apiBaseimportacaoConcorrenteMutation<any>({
            url: `/concorrente/${data.id}`,
            method: "PUT",
            data,
        })
    };

    validarLoteConcorrentes = (data: ValidarLote[]) => {
        return apiBaseimportacaoConcorrenteMutation<any>({
            url: `/concorrente/validarLote/${USUARIO_AUTHENTICADO}`,
            method: "POST",
            data,
        })
    };

    confirmarImportacaoConcorrentes = (data: ValidarLote[]) => {
        return apiBaseimportacaoConcorrenteMutation<any>({
            url: `/concorrente/lote/${USUARIO_AUTHENTICADO}`,
            method: "POST",
            data,
        })
    };

    validarLoteProdutosConcorrentes = (data: ValidarLote[]) => {
        return apiBaseimportacaoProdutosConcorrenteMutation<any>({
            url: `/concorrenteProduto/validarLote/${USUARIO_AUTHENTICADO}`,
            method: "POST",
            data,
        })
    };

    confirmarImportacaoProdutosConcorrentes = (data: ValidarLote[]) => {
        return apiBaseimportacaoProdutosConcorrenteMutation<any>({
            url: `/concorrenteProduto/lote/${USUARIO_AUTHENTICADO}`,
            method: "POST",
            data,
        })
    };


 }

export default new ImportacaoService();
