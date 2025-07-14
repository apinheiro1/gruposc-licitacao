import { apiBaseImportacaoDadosAdicionaisItensQuery } from "@/utils/Api";
import { ImportacaoDadosAdicionaisItensApiList, ImportacaoDadosAdicionaisItensFormData, ImportacaoDadosAdicionaisItensFormDataNewItem } from "../types/ImportacaoDadosAdicionaisItensTypes";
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
}

export default new ImportacaoDadosAdicionaisItensService();
