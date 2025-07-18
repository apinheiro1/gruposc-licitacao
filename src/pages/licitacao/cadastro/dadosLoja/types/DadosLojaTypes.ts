export interface DadosLojaApiList {
    id: number,
    uf?: string;    
    usuario?: string;
    cnpj?: string;
    estabelecimentoId?: string;
    
}

export interface DadosLojaFilterForm {   
    id?: number,
    uf?: string;    
    usuario?: string;
    cnpj?: string;
    estabelecimentoId?: string;
}

export const DadosLojaDefaultFilters: DadosLojaFilterForm = {
    id: 0,
    uf: '',    
    usuario: "",
    cnpj: "",
    estabelecimentoId: "",
};



