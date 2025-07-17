export interface ProdutoConcorrenteApiList {
    id:string,
    descricao: string,
    usuario?: string;
}

export interface ProdutoConcorrenteFilterForm {   
    id?: string,
    descricao?: string;
    usuario?: string;
}

export const ProdutoConcorrenteDefaultFilters: ProdutoConcorrenteFilterForm = {
    id: "",
    descricao: "",
    usuario: "",
};



