import { apiBaseImportacaoDadosAdicionaisItensQuery } from "@/utils/Api";
import { ImportacaoDadosAdicionaisItensApiList, ImportacaoDadosAdicionaisItensApiListValidate, ImportacaoDadosAdicionaisItensFormDataNewItem } from "../types/ImportacaoDadosAdicionaisItensTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";

class ImportacaoDadosAdicionaisItensService {
  list = (params) => {
    return apiBaseImportacaoDadosAdicionaisItensQuery<ResponseHasNextType<ImportacaoDadosAdicionaisItensApiList[]>>({
      url: "/importacao-informacoes-adicionais-itens",
      method: "GET",
      params,
    })
  };

  addItem = (data: ImportacaoDadosAdicionaisItensFormDataNewItem) => {
    return apiBaseImportacaoDadosAdicionaisItensQuery({
      url: "/importacao-informacoes-adicionais-itens",
      method: "POST",
      data,
    });
  };

  updateItem = (itemId: string, data: ImportacaoDadosAdicionaisItensFormDataNewItem) => {
    return apiBaseImportacaoDadosAdicionaisItensQuery({
      url: `/importacao-informacoes-adicionais-itens/${itemId}` ,
      method: "PUT",
      data,
    });
  };

  deleteItem = (itemId: string) => {
    return apiBaseImportacaoDadosAdicionaisItensQuery({
      url: `/importacao-informacoes-adicionais-itens/${itemId}` ,
      method: "DELETE",
    });
  };

  validateBatch = (data: ImportacaoDadosAdicionaisItensFormDataNewItem[]) => {
    return apiBaseImportacaoDadosAdicionaisItensQuery({
      url: "/importacao-informacoes-adicionais-itens/validarLote/JOSE.NETO.EXT",
      method: "POST",
      data,
    });
  };

  confirmImport = (data: ImportacaoDadosAdicionaisItensFormDataNewItem[]) => {
    return apiBaseImportacaoDadosAdicionaisItensQuery({
      url: "/importacao-informacoes-adicionais-itens/lote/JOSE.NETO.EXT",
      method: "POST",
      data,
    });
  };

  exportErrors = (data: ImportacaoDadosAdicionaisItensFormDataNewItem[]) => {
    return apiBaseImportacaoDadosAdicionaisItensQuery({
      url: "/importacao-informacoes-adicionais-itens/exportar-erros",
      method: "POST",
      data,
      responseType: "blob",
    });
  };
}

export default new ImportacaoDadosAdicionaisItensService();
