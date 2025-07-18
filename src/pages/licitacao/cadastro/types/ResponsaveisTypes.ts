export interface ResponsavelApiList {    
    cpf?: string;
    nome?: string;
    cargo?: string;
    ativo?: boolean;
    rg?: string;
}

export interface ResponsavelFilterForm {    
    cpf?: string;
    rg?: string;
    nome?: string;
    cargo?: string;
    ativo?: boolean;
}

export const ResponsavelDefaultFilters: ResponsavelFilterForm = {    
    cpf: "",
    nome: "",
    cargo: "",
    ativo: null,
    rg: "",
};



