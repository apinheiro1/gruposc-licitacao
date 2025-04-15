import { apiBaseLicitacoesQuery, licitacaoApi } from "@/utils/Api";
import { ChecklistApiList } from "../types/ChecklistTypes";

export interface ChecklistGetParams {
  checkListId?: string;
  dataCriacaoDe?: string;
  dataCriacaoAte?: string;
  dataAberturaDe?: string;
  dataAberturaAte?: string;
  edital?: string;
  modalidade?: {
    modalidadeLicitacaoId?: number;
    modalidadeLicitacaoDescricao?: string;
  }[];
  status?: string[];
  uf?: string[];
  respCaptacao?: string;
  respProcessos?: string;
  razaoSocial?: string;
  cnpj?: string;
  produto?: string;
  fabricante?: string;
  aplicarPaginacao?: boolean;
  pageNumber?: number;
  pageSize?: number;
}

class ChecklistService {
  list = (data?: ChecklistGetParams) => {
    return apiBaseLicitacoesQuery<ChecklistApiList[]>({
      url: "/registros",
      method: "POST",
      data,
    })
  };
}

export default new ChecklistService();
