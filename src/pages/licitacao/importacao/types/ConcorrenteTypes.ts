export interface ConcorrenteApiList {
    id: string,
    descricao: string,
    usuario?: string;
}

export interface ConcorrenteFilterForm {
    id?: string,
    descricao?: string;
    usuario?: string;
}

export const ConcorrenteDefaultFilters: ConcorrenteFilterForm = {
    id: "",
    descricao: "",
    usuario: "",
};
