import {
  apiBaseAprovarEmpenhoQuery,
  apiBaseLicitacoesQuery,
} from "@/utils/Api";
import { AprovarEmpenhoApiList } from "../types/AprovarEmpenhoTypes";
import { AprovarEmpenhoStatus } from "../constants/AprovarEmpenhoConstants";

class AprovarEmpenhoService {
  list = (params?: Record<string, any>) => {
    console.log('params:', params)
    return apiBaseAprovarEmpenhoQuery<any>({
      url: "/aprovar-empenhos/aprovacaoes",
      method: "GET",
      params,
    });

   /* return Promise.resolve({
      data: [
        {
          clienteRazaoSocial: "Empresa Exemplo LTDA",
          clienteIdERP: "ERP12345",
          clienteTipoCredito: "Crédito Padrão",
          representanteNome: "João Silva",
          empenhoData: new Date("2025-01-15T00:00:00Z"),
          empenhoCodigoId: "EMPN123",
          contratoLicitacaoId: "CL456",
          clienteId: 789,
          estabelecimentoId: "EST01",
          contratoLicitacaoSeq: 1,
          tipoPedidoId: "TP01",
          clienteIdFaturamento: 321,
          usuarioId: "USR123",
          clienteEndereco: "Rua A, 123, Centro",
          ufIdDestino: "SP",
          tipoEnderecoId: "Residencial",
          clienteEnderecoSeq: 1,
          empenhoGradeSeq: 1,
          empenhoItemQtd: 100.5,
          empenhoItemQtdeValor: 200.75,
          itemSaldoEmpenho: 50.25,
          itemId: "ITEM001",
          itemDescricao: "Produto Exemplo",
          itemRefrigerado: true,
          itemTipoCarga: "Refrigerada",
          familiaComercialId: "FC01",
          familiaComercialDescricao: "Alimentos",
          itemControlado: false,
          unidadeMedidaId: "UN",
          itemInfComplementar: "Instruções adicionais",
          fabricanteId: "FAB001",
          fabricanteNomeAbreviado: "FAB",
          fabricanteNome: "Fabricante Exemplo SA",
          familiaMaterialDescricao: "Plástico",
          grupoEstoqueDescricao: "Estoque Geral",
          grupoEstoqueId: "GE01",
          familiaMaterialId: "FM01",
          unidadeMedidaSigla: "kg",
          itemValorNegociado: 150.0,
          empenhoItemValidado: true,
          usuarioIdAprovacao: 456,
          empenhoMotivoAprovacao: "Aprovado sem ressalvas",
          empenhoDataAprovacao: new Date("2025-02-01T00:00:00Z"),
          ordemCompraNumero: "OC789",
          ordemCompraData: new Date("2025-03-01T00:00:00Z"),
          ordemCompraUsuarioId: 101,
          ordemCompraGerada: true,
          empenhoSituacao: AprovarEmpenhoStatus.aprovado.value,
          aproFinUsuarioIdAprovacao: 202,
          aproFinMotivoAprovacao: "Validação financeira concluída",
          aproFinDataAprovacao: new Date("2025-03-05T00:00:00Z"),
          contratoLicitacaoData: new Date("2025-01-01T00:00:00Z"),
          itemSaldoContrato: 300.0,
          quantidadeLiberada: 80.0,
          vinculado: false,
          nfDevolucao: "NF123456",
          itemValorDescontoCAP: 10.0,
          precoCompra: 140.0,
          codIdentific: "CID001",

          empenhoDocumento: "CID001",
          usuarioName: 'Guilherme',
          usuarioAprovadorName: 'Luiz'
        },
      ],
      hasNextPage: false,
      pageNumber: 1,
      pageSize: 2,
    });*/
  };
}

export default new AprovarEmpenhoService();
