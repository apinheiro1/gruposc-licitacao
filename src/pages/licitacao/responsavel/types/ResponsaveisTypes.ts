export interface ResponsavelApiList {
    id?: string,
    cpf?: string;
    nome?: string;
    cargo?: string;
    ativo?: boolean;
}

export interface ResponsavelFilterForm {
    id?: string,
    cpf?: string;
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
};



