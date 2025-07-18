export interface ProdutoConcorrenteApiList {
    id:number,
    descricao: string,
    usuario?: string;
}

export interface ProdutoConcorrenteFilterForm {   
    id?: number,
    descricao?: string;
    usuario?: string;
}

export const ProdutoConcorrenteDefaultFilters: ProdutoConcorrenteFilterForm = {
    id: 0,
    descricao: "",
    usuario: "",
};



