export interface ConcorrenteApiList {
    id: number,
    descricao: string,
    usuario?: string;

}

export interface ConcorrenteFilterForm {
    id?: number,
    descricao?: string;
    usuario?: string;
    pageNumber?:number;
    pageSize?:number;
}

export const ConcorrenteDefaultFilters: ConcorrenteFilterForm = {
    id: 0,
    descricao: "",
    usuario: "",
};

export interface ValidarLote {
  descricao: string
}
