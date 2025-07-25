export interface OrdemCompraApiList {
    id:string,
    nomeArquivo: string,
    empenhoId: string,
    contratoId: string,
    estabelecimentoId:number,
    tipoPedido: number,
    clienteCNPJ: number,
    clienteRazaoSocial: string,
    clienteCNPJFAT: string,
    clienteRazaoSocialFAT: string,
    usuarioIdLog: string,
    tipoTransacao: string,
    dataLog: string
}

export interface OrdemCompraFilterForm {
    dataLogDe: "",
    dataLogAte: "",
    contratoId: string;
    empenhoId: string;
    clienteId: string;
    estabelecimento: { label: string; value: string } | null;
    estabelecimentoId: string;
    pageNumber?:number;
    pageSize?:number;

}

export const OrdemCompraDefaultFilters: OrdemCompraFilterForm = {
    dataLogDe: "",
    dataLogAte: "",
    contratoId: "",
    empenhoId: "",
    clienteId: "",
    estabelecimento: null,
    estabelecimentoId: '',

};

