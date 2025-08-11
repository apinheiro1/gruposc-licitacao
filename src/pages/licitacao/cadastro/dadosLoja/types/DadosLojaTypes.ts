export interface DadosLojaApiList {    
    id?: number;
    ufId?: string;    
    usuario?: string;
    cnpj?: string;
    estabelecimentoId?: string;
    estabelecimentoRazaoSocial?: string;
    dadosBancarios?: string;
    
}


export interface PagedResult<T> {
    currentPage: number;
    pageSize: number;
    hasNextPage: boolean;
    data: T[];
}


export interface Uf {
    ufId: string;
}

export interface Estabelecimento {
    estabelecimentoId: string;
}

export interface DadosLojaFormList {
    uf: { label: string; value: string } | null;
    cnpj: string;
    estabelecimento: { label: string; value: string } | null;
}

export const DadosLojaFormDefaultList: DadosLojaFormList = {
    uf: null,
    cnpj: "",
    estabelecimento: null,
};

export interface DadosLojaFilterForm {       
    id?: number;
    uf?: string;
    ufIdFilter?: { label: string; value: string } | null;
    ufId?:string 
    usuario?: string;
    cnpj?: string;
    estabelecimento?: { label: string; value: string } | null;
    estabelecimentoId?: string;
    estabelecimentoRazaoSocial?: string;
    dadosBancarios?: string;
}

export const DadosLojaDefaultFilters: DadosLojaFilterForm = {   
    id:0,
    uf: '', 
    ufId: "",
    ufIdFilter: null,
    usuario: "",
    cnpj: "",
    estabelecimento: null,
    estabelecimentoId: "",
    estabelecimentoRazaoSocial: "",
    dadosBancarios: "",
};



