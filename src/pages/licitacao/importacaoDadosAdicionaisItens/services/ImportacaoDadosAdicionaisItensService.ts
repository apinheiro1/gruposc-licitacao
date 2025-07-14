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
}

export default new ImportacaoDadosAdicionaisItensService();
