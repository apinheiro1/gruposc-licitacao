
export interface LogEmpenhoFilterForm {
    contratoEmpenhoId: string
    empenhoId: string
    clienteCNPJEmpenho: string
    razaoSocialEmpenho: string
    ordemCompraEmpenho: string
    statusEmpenho: string
    estabelecimento: { label: string; value: string } | null;
    estabelecimentoEmpenho: string;
    pageNumber?:number;
    pageSize?:number;

}

export const LogEmpenhoDefaultFilters: LogEmpenhoFilterForm = {
    contratoEmpenhoId: '',
    empenhoId: '',
    clienteCNPJEmpenho: '',
    razaoSocialEmpenho: '',
    ordemCompraEmpenho: '',
    statusEmpenho: '',
    estabelecimento: null,
    estabelecimentoEmpenho: '',

};


export interface LogEmpenhoApiList {
    contratoLicitacaoId: string,
    empenhoCodigoId: string,
    clienteCNPJFaturamento: string,
    clienteRazaoSocialFaturamento: string,
    empenhoStatusId: string,
    empenhoDataAlteracao: string,
    usuarioIdAlteracao: string
}
export interface LogEmpenhoApiListGrade {
    empenhoCodigoId:string,
    itemId: string,
    itemDescricao: string,
    empenhoStatusId: string,
    dataAlteracao: string,
    empenhoItemQtd: string,
    empenhoItemQtdeValor: string,
    clienteEndereco: string,
    usuarioIdAlteracao: string,
}












