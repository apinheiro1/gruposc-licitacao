import { apiBaseLicitacoesMutation, apiBaseLicitacoesQuery, apiBasePropostaQuery } from "@/utils/Api";
import { PropostaApiList, PropostaGetApi, PropostaGetParams } from "../types/PropostaTypes";
import { ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { removeUndefined } from '@/hooks/RemoveUndefinedParams'

class ChecklistService {
  list = (params?: PropostaGetParams) => {
    const cleanedParams = removeUndefined(params ?? {});
    return apiBasePropostaQuery<ResponseHasNextType<PropostaApiList>>({
      url: "/proposta",
      method: "GET",
      params: cleanedParams,
    })
  };

  create = (data?: any) => {
    return apiBaseLicitacoesMutation<any>({
      url: "/checklists",
      method: "POST",
      data,
    })
  };

  delete = (id: number) => {
    return apiBaseLicitacoesQuery<PropostaGetApi>({
      url: `/registros/${id}`,
      method: "DELETE",
    })
  };

  getChecklist = (id: string) => {
    return Promise.resolve(checklistFixo);
  };

  getChecklist1 = (id: string) => {
    return apiBaseLicitacoesQuery<PropostaGetApi>({
      url: `/registros/${id}`,
      method: "GET",
    })
  };
}


const checklistFixo: PropostaGetApi[] = [

  
  {
    "checkListId": 6647,
    "clienteCNPJ": "39563911000162",
    "clienteId": 21917,
    "razao": "FUNDO MUNICIPAL DE SAUDE PMVR SMS",
    "uf": "RJ",
    "prazoEntregaDias": 15,
    "nivelImportanciaId": "Alto",
    "modalidadeId": "7",
    "valorTotal": 180976.8923,
    "icms": 20.0000,
    "totalTitulo": 0.0000,
    "titulosAcima": null,
    "vigencia": "12 MESES",
    "tipoCliente": "J",
    "cod": "000030610",
    "dtAbertura": "2022-08-15T09:00:00",
    "dtLimite": "2022-08-15T09:00:00",
    "dtCredenc": "2022-07-29T00:00:00",
    "formaEnvioId": "",
    "cap": "s",
    "processo": "844/2022",
    "edital": "89/2022",
    "dtEnvioDoc": null,
    "observacao": "7.2. A Contratada dará garantia de, no mínimo, 12 (doze) meses para todos os objetos adquiridos, a contar da data de recebimento definitivo do objeto;",
    "responsCaptacao": "BARBARA",
    "responsAutoriz": "EDIR",
    "responsConferenc1": "JEISE",
    "responsConferenc2": "",
    "status": "ini",
    "capPorcent": 21.5300,
    "obsSupervisor": "",
    "validadeExigida": "CONFORME OBSERVAÇÃO",
    "dataCriacao": "2022-07-29T15:58:50.887",
    "portalPago": null,
    "pathArquivos": null,
    "itens": [
      {
        "itemLicitacaoId": 34054,
        "checkListId": 6647,
        "itemNome": "ARIMIDEX C 28 COMP",
        "laboratorio": "ASTRAZENECA",
        "valorUnitario": 764.2300,
        "valorTotal": 7710.3165,
        "estabelecimentoId": "26",
        "itemRegistrado": "s",
        "sequencia": "026",
        "itemId": "01072",
        "qtdUNDCXA": 28,
        "qtdEdital": 360,
        "fabricanteId": "1012",
        "desconto": 0,
        "regime": "REGIME NORMAL",
        "valorMinLance": null,
        "autorizado": "n",
        "acaoJuridica": "n",
        "descontAcaoJurid": 0.0000,
        "dataRetornoLab": null,
        "capAplicado": "n",
        "valorUnitDesc": 599.6913,
        "licitLab": null,
        "valorCompraCx": null,
        "meEpp": null,
        "dataSolicitacao": null,
        "codigoSap": null
      },
      {
        "itemLicitacaoId": 34055,
        "checkListId": 6647,
        "itemNome": "FASENRA 30MG ML 1 SER PREENCH",
        "laboratorio": "ASTRAZENECA",
        "valorUnitario": 14609.8400,
        "valorTotal": 137572.0974,
        "estabelecimentoId": "12",
        "itemRegistrado": "s",
        "sequencia": "037",
        "itemId": "110335",
        "qtdUNDCXA": 1,
        "qtdEdital": 12,
        "fabricanteId": "1012",
        "desconto": 0,
        "regime": "REGIME NORMAL",
        "valorMinLance": null,
        "autorizado": "n",
        "acaoJuridica": "n",
        "descontAcaoJurid": 0.0000,
        "dataRetornoLab": null,
        "capAplicado": "n",
        "valorUnitDesc": 11464.3414,
        "licitLab": null,
        "valorCompraCx": null,
        "meEpp": null,
        "dataSolicitacao": null,
        "codigoSap": null
      }
      // ... demais itens do primeiro checklist
    ]
  },

  {
    "checkListId": 6648,
    "clienteCNPJ": "10571982000125",
    "clienteId": 271608,
    "razao": "ESTADO DE PERNAMBUCO",
    "uf": "PE",
    "prazoEntregaDias": 15,
    "nivelImportanciaId": "Moderado",
    "modalidadeId": "4",
    "valorTotal": 117150.6565,
    "icms": 18.0000,
    "totalTitulo": 0.0000,
    "titulosAcima": null,
    "vigencia": "ENTREGA UNICA",
    "tipoCliente": "J",
    "cod": "000308102",
    "dtAbertura": "2022-08-03T18:00:00",
    "dtLimite": "2022-08-03T18:00:00",
    "dtCredenc": "2022-07-29T00:00:00",
    "formaEnvioId": "",
    "cap": "s",
    "processo": "3095-07/22",
    "edital": "3095/2022",
    "dtEnvioDoc": null,
    "observacao": "",
    "responsCaptacao": "KAUANI",
    "responsAutoriz": "MARIANA",
    "responsConferenc1": "",
    "responsConferenc2": "",
    "status": "ini",
    "capPorcent": 21.5300,
    "obsSupervisor": "",
    "validadeExigida": "SEM INFORMAÇÃO",
    "dataCriacao": "2022-07-29T15:59:00.467",
    "portalPago": null,
    "pathArquivos": null,
    "itens": [
      {
        "itemLicitacaoId": 34061,
        "checkListId": 6648,
        "itemNome": "BENLYSTA 200MG ML 4SER 1ML+CAN",
        "laboratorio": "GLAXO II",
        "valorUnitario": 5742.0600,
        "valorTotal": 117150.6565,
        "estabelecimentoId": "12",
        "itemRegistrado": "s",
        "sequencia": "1",
        "itemId": "112111",
        "qtdUNDCXA": 1,
        "qtdEdital": 26,
        "fabricanteId": "50835",
        "desconto": 0,
        "regime": "REGIME NORMAL",
        "valorMinLance": null,
        "autorizado": "ag",
        "acaoJuridica": "n",
        "descontAcaoJurid": 0.0000,
        "dataRetornoLab": null,
        "capAplicado": "n",
        "valorUnitDesc": 4505.7945,
        "licitLab": null,
        "valorCompraCx": null,
        "meEpp": null,
        "dataSolicitacao": null,
        "codigoSap": null
      }
    ]
  },

];

export default new ChecklistService();
