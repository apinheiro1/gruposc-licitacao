import { createScopedApi } from "@/utils/Api"

const PREFIX = '/licitacao-checklist/api/v1';

const licitacaoApi = createScopedApi(PREFIX);

class ModalidadeService {
    list = () => {
        return Promise.resolve({data: [
            {
                "modalidadeLicitacaoId": 1,
                "modalidadeLicitacaoDescricao": "CONCORRÊNCIA INTERNACIONAL"
            },
            {
                "modalidadeLicitacaoId": 2,
                "modalidadeLicitacaoDescricao": "CONCORRÊNCIA PÚBLICA"
            },
            {
                "modalidadeLicitacaoId": 3,
                "modalidadeLicitacaoDescricao": "CONVITE"
            },
            {
                "modalidadeLicitacaoId": 4,
                "modalidadeLicitacaoDescricao": "DISPENSA DE LICITAÇÃO"
            },
            {
                "modalidadeLicitacaoId": 5,
                "modalidadeLicitacaoDescricao": "INEXIGIBILIDADE"
            },
            {
                "modalidadeLicitacaoId": 6,
                "modalidadeLicitacaoDescricao": "LEILÃO"
            },
            {
                "modalidadeLicitacaoId": 7,
                "modalidadeLicitacaoDescricao": "PREGÃO ELETRÔNICO"
            },
            {
                "modalidadeLicitacaoId": 8,
                "modalidadeLicitacaoDescricao": "PREGÃO PRESENCIAL"
            },
            {
                "modalidadeLicitacaoId": 9,
                "modalidadeLicitacaoDescricao": "TOMADA DE PREÇOS"
            },
            {
                "modalidadeLicitacaoId": 10,
                "modalidadeLicitacaoDescricao": "ADESÃO DE ATA"
            },
            {
                "modalidadeLicitacaoId": 11,
                "modalidadeLicitacaoDescricao": "PROCESSO DE TROCA"
            },
            {
                "modalidadeLicitacaoId": 12,
                "modalidadeLicitacaoDescricao": "REFATURAMENTO"
            },
            {
                "modalidadeLicitacaoId": 13,
                "modalidadeLicitacaoDescricao": "BONIFICAÇÃO"
            },
            {
                "modalidadeLicitacaoId": 14,
                "modalidadeLicitacaoDescricao": "DISPENSA ELETRÔNICA"
            },
            {
                "modalidadeLicitacaoId": 17,
                "modalidadeLicitacaoDescricao": "DISPENSA – PRIVADO"
            },
            {
                "modalidadeLicitacaoId": 18,
                "modalidadeLicitacaoDescricao": "PREGÃO - PRIVADO"
            },
            {
                "modalidadeLicitacaoId": 19,
                "modalidadeLicitacaoDescricao": "CHAMAMENTO – PRIVADO"
            },
            {
                "modalidadeLicitacaoId": 20,
                "modalidadeLicitacaoDescricao": "RECUSA"
            },
            {
                "modalidadeLicitacaoId": 21,
                "modalidadeLicitacaoDescricao": "PROGRAMAÇÃO"
            },
            {
                "modalidadeLicitacaoId": 22,
                "modalidadeLicitacaoDescricao": "ANTECIPAÇÃO"
            },
            {
                "modalidadeLicitacaoId": 23,
                "modalidadeLicitacaoDescricao": "BLOQUEIO JUDICIAL"
            }
        ]})
        return licitacaoApi.get('/Modalidade')
    }
}

export default new ModalidadeService();