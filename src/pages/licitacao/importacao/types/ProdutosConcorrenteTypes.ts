export interface ProdutoConcorrenteApiList {
    id:number,
    descricao: string,
    usuario?: string;
}

export interface ProdutoConcorrenteFilterForm {   
    id?: number,
    descricao?: string;
    usuario?: string;
    pageNumber?:number;
    pageSize?:number;
}

export const ProdutoConcorrenteDefaultFilters: ProdutoConcorrenteFilterForm = {
    id: 0,
    descricao: "",
    usuario: "",
};



