import { apiBaseAprovarEmpenhoQuery } from "@/utils/Api";
import { ProdutosApiList, ProdutosApiListGetParams } from "../types/ProdutosTypes";

class ProdutosService {
    list = (params?: ProdutosApiListGetParams) => {
        return apiBaseAprovarEmpenhoQuery<ProdutosApiList[]>({
            url: "/carrega-produtos",
            method: "GET",
            params,
        })
    };
}

export default new ProdutosService();
