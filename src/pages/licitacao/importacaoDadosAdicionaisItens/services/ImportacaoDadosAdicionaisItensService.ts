import { apiBaseImportacaoDadosAdicionaisItensQuery } from "@/utils/Api";
import { ImportacaoDadosAdicionaisItensApiList } from "../types/ImportacaoDadosAdicionaisItensTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";

class ImportacaoDadosAdicionaisItensService {
  list = (params) => {
    return apiBaseImportacaoDadosAdicionaisItensQuery<ResponseHasNextType<ImportacaoDadosAdicionaisItensApiList[]>>({
      url: "/importacao-informacoes-adicionais-itens",
      method: "GET",
      params,
    })
  };
}

export default new ImportacaoDadosAdicionaisItensService();
