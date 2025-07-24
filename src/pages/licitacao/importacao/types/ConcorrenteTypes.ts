export interface ConcorrenteApiList {
    id: string,
    descricao: string,
    usuario?: string;
    
}

export interface ConcorrenteFilterForm {
    id?: string,
    descricao?: string;
    usuario?: string;
    pageNumber?:number;
    pageSize?:number;
}

export const ConcorrenteDefaultFilters: ConcorrenteFilterForm = {
    id: "",
    descricao: "",
    usuario: "",
};
