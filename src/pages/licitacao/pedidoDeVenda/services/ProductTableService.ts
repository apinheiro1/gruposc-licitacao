import { PaginationType, ResponseHasNextType } from "@/globalTypes/ResponseTypes";
import { apiBasePedidoQuery } from "@/utils/Api";
import { CancelamentoPedidoForm, PedidoCompletoModel, PedidoFilter, PedidoModel } from "../types/Pedido";
import { AtendenteModel, ClienteModel, CondicaoPagamentoModel, EstabelecimentoModel, ItemModel, StatusModel, TipoEnderecoModel, TipoPedidoModel } from "../types/PedidoParams";
import { downloadBlobFile } from '@/utils/downloadBlobFile';
import { ExportarPageSize } from "@/constants/ExportarConstants";
import { FollowUpForm, FollowUpModel } from "../types/FollowUp";
import { FollowUpTipoModel } from "../types/FollowUpParams";


const mockNaturezas = [
  { id: 601, descricao: "601 - VENDAS CRM X EMS-INTERESTADUAL | VND" },
  { id: 602, descricao: "602 - DOACAO CRM X EMS-INTERESTADUAL | DOA" },
  { id: 603, descricao: "603 - BONIFICAÇÃO CRM | BON" },
  { id: 604, descricao: "604 - DEVOLUÇÃO CRM | DEV" },
  { id: 605, descricao: "605 - TRANSFERÊNCIA ENTRE FILIAIS | TRF" },
  { id: 606, descricao: "606 - AJUSTE DE ESTOQUE | AJU" },
  { id: 607, descricao: "607 - VENDA EXPORTAÇÃO | VEX" },
  { id: 608, descricao: "608 - VENDA INTERNA | VIN" },
  { id: 609, descricao: "609 - RETORNO DE MERCADORIA | RET" },
  { id: 610, descricao: "610 - CONSUMO INTERNO | CON" },
  { id: 611, descricao: "611 - PERDA/QUEBRA | PER" },
  { id: 612, descricao: "612 - AMOSTRA GRÁTIS | AMO" },
  { id: 613, descricao: "613 - REMESSA PARA CONSERTO | REM" },
  { id: 614, descricao: "614 - COMPRA PARA INDUSTRIALIZAÇÃO | CPI" },
  { id: 615, descricao: "615 - COMPRA PARA COMERCIALIZAÇÃO | CPC" },
  { id: 616, descricao: "616 - COMPRA PARA USO E CONSUMO | CPU" },
  { id: 617, descricao: "617 - COMPRA DE ATIVO IMOBILIZADO | CAI" },
  { id: 618, descricao: "618 - ENTRADA DE DEVOLUÇÃO DE COMPRA | EDC" },
  { id: 619, descricao: "619 - ENTRADA DE BONIFICAÇÃO | EBO" },
  { id: 620, descricao: "620 - ENTRADA DE TRANSFERÊNCIA | ENT" },
  { id: 650, descricao: "650 - VENDAS - ENTREGA FUTURA | VND" },
  { id: 651, descricao: "651 - VENDA PARA SIMPLES REMESSA | VSR" },
  { id: 652, descricao: "652 - VENDA PARA DEMONSTRAÇÃO | VDE" },
  { id: 653, descricao: "653 - VENDA PARA INDUSTRIALIZAÇÃO | VIN" },
  { id: 654, descricao: "654 - VENDA PARA CONSERTO | VCO" },
  { id: 655, descricao: "655 - VENDA PARA USO E CONSUMO | VUC" },
  { id: 656, descricao: "656 - VENDA DE ATIVO IMOBILIZADO | VAI" },
  { id: 657, descricao: "657 - VENDA DE AMOSTRA GRÁTIS | VAG" },
  { id: 658, descricao: "658 - VENDA DE BRINDE | VBR" },
  { id: 659, descricao: "659 - VENDA DE SERVIÇO | VSE" },
];

class ProductTableService {
  listClientes = (query: string, page: number): Promise<ClienteModel[]> => {
    return apiBasePedidoQuery({
      method: "GET",
      url: `/cliente`,
      params: { 
        buscar: query,
        pageNumber: page,
      },
    }).then((res) => (res["data"] as ClienteModel[]) ?? []);
  };
  listEstabelecimentos = (query: string, page: number): Promise<EstabelecimentoModel[]> => {
    return apiBasePedidoQuery({
      method: "GET",
      url: `/estabelecimento`,
      params: { 
        buscar: query,
        pageNumber: page,
      },
    }).then((res) => (res["data"] as EstabelecimentoModel[]) ?? []);
  };
  listStatus = (query: string, page: number): Promise<StatusModel[]> => {
    return apiBasePedidoQuery({
      method: "GET",
      url: `/pedido/status`,
      params: { pageNumber: page },
    }).then((res) => (res["data"] as StatusModel[]) ?? []);
  };
  listAtendentes = (query: string, page: number): Promise<AtendenteModel[]> => {
    return apiBasePedidoQuery({
      method: "GET",
      url: `/atendente`,
      params: { 
        buscar: query,
        pageNumber: page,
      },
    }).then((res) => (res["data"] as AtendenteModel[]) ?? []);
  };
  listItems = (query: string, page: number): Promise<ItemModel[]> => {
    return apiBasePedidoQuery({
      method: "GET",
      url: `/item`,
      params: { 
        buscar: query,
        pageNumber: page,
      },
    }).then((res) => (res["data"] as ItemModel[]) ?? []);
  };

  listFollowUp = (pedidoId: number): Promise<FollowUpModel[]> => {
    return apiBasePedidoQuery({
      method: "GET",
      url: `/fallow-up/${pedidoId}`,
    });
  };
  listFollowUpTipos = (): Promise<FollowUpTipoModel[]> => {
    return apiBasePedidoQuery({
      method: "GET",
      url: `/fallow-up/tipos`,
    });
  };
  saveFollowUp = async (pedidoId: number, data: FollowUpForm): Promise<void> => {
    await apiBasePedidoQuery({
      method: "POST",
      url: `/fallow-up/${pedidoId}`,
      data,
    });
  };

  cancelaPedido = async (pedidoId: number, data: CancelamentoPedidoForm): Promise<void> => {
    await apiBasePedidoQuery({
      method: "POST",
      url: `/pedido/${pedidoId}/cancelar`,
      data,
    });
  };

  pesquisaPedido = (filter: PedidoFilter & PaginationType): Promise<ResponseHasNextType<PedidoModel>> => {
    return apiBasePedidoQuery({
      method: "GET",
      url: `/pedido`,
      params: filter,
    });
  };
  exportarPedido = async (filter: PedidoFilter & PaginationType) => {
    const blob = await apiBasePedidoQuery({
      method: "GET",
      url: `/pedido`,
      responseType: 'blob',
      params: {
        ...filter,
        pageSize: ExportarPageSize,
        exportarComo: 'Excel',
      },
    });
    downloadBlobFile(
      blob as BlobPart, 
      "pedidos.xlsx", 
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
  };
  
  getPedido = (id: string): Promise<PedidoCompletoModel> => {
    return apiBasePedidoQuery({
      method: "GET",
      url: `/pedido/GetPedidoById/${id}`,
    }).then((res) => (res["data"] as PedidoCompletoModel));
  };


  // TODO
  listTiposEndereco = (query: string, page: number): Promise<TipoEnderecoModel[]> => {
    return apiBasePedidoQuery({
      method: "GET",
      url: `/pedido/tipos-endereco`,
      params: { pageNumber: page },
    }).then((res) => (res["data"] as TipoEnderecoModel[]) ?? []);
  };
  listCondicoesPagamento = (query: string, page: number): Promise<CondicaoPagamentoModel[]> => {
    return apiBasePedidoQuery({
      method: "GET",
      url: `/pedido/condicoes-pagamento`,
      params: { pageNumber: page },
    }).then((res) => (res["data"] as CondicaoPagamentoModel[]) ?? []);
  };
  listTiposPedido = (query: string, page: number): Promise<TipoPedidoModel[]> => {
    return apiBasePedidoQuery({
      method: "GET",
      url: `/pedido/tipo`,
      params: { pageNumber: page },
    }).then((res) => (res["data"] as TipoPedidoModel[]) ?? []);
  };
}

export default new ProductTableService();