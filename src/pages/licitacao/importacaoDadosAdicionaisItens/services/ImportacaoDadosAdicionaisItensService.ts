import { apiBaseImportacaoDadosAdicionaisItensQuery } from "@/utils/Api";
import { ImportacaoDadosAdicionaisItensApiList, ImportacaoDadosAdicionaisItensFormData } from "../types/ImportacaoDadosAdicionaisItensTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";

class ImportacaoDadosAdicionaisItensService {
  list = (params) => {
    return apiBaseImportacaoDadosAdicionaisItensQuery<ResponseHasNextType<ImportacaoDadosAdicionaisItensApiList[]>>({
      url: "/importacao-informacoes-adicionais-itens",
      method: "GET",
      params,
    })
  };

  addItem = (data: ImportacaoDadosAdicionaisItensFormData) => {
    return apiBaseImportacaoDadosAdicionaisItensQuery({
      url: "/importacao-informacoes-adicionais-itens",
      method: "POST",
      data,
    });
  };
}

export default new ImportacaoDadosAdicionaisItensService();
