export interface ProdutoConcorrenteApiList {
    id:string,
    descricao: string,

}

export interface ProdutoConcorrenteFilterForm {   
    descricao: string;

}

export const ProdutoConcorrenteDefaultFilters: ProdutoConcorrenteFilterForm = {
    descricao: "",

};

