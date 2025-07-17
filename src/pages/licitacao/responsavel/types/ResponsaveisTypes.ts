export interface ResponsavelApiList {
    id?: string,
    cpf?: string;
    nome?: string;
    cargo?: string;
    ativo?: boolean;
    rg?: string;
}

export interface ResponsavelFilterForm {
    id?: string,
    cpf?: string;
    rg?: string;
    nome?: string;
    cargo?: string;
    ativo?: boolean;
}

export const ResponsavelDefaultFilters: ResponsavelFilterForm = {
    id: "",
    cpf: "",
    nome: "",
    cargo: "",
    ativo: null,
    rg: null,
};



