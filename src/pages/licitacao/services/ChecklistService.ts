import { createScopedApi } from "@/utils/Api"

const PREFIX = '/licitacao-checklist/api/v1';

const licitacaoApi = createScopedApi(PREFIX);

class ChecklistService {
    list = () => {
        return licitacaoApi.get('/selecionar-registros')
    }
}

export default new ChecklistService();