export interface DadosLojaApiList {    
    ufId?: string;    
    usuario?: string;
    cnpj?: string;
    estabelecimentoId?: string;
    estabelecimentoRazaoSocial?: string;
    
}

export interface DadosLojaFilterForm {       
    ufId?: string;    
    usuario?: string;
    cnpj?: string;
    estabelecimentoId?: string;
    estabelecimentoRazaoSocial?: string;
}

export const DadosLojaDefaultFilters: DadosLojaFilterForm = {   
    ufId: '',    
    usuario: "",
    cnpj: "",
    estabelecimentoId: "",
    estabelecimentoRazaoSocial:""
};



