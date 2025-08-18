export interface LicitacaoApiList {
  contratoLicitacaoId: string | null;
  clienteCNPJ: string | null;
  clienteIdERP: string | null;
  clienteRazaoSocial: string | null;
  estabelecimentoId: number;
  ufId: string | null;
  contratoLicitacaoProcesso: string | null;
  modalidadeLicitacaoDescricao: string | null;
  contratoLicitacaoData: string | null; // ISO date-time
  contratoLicitacaoDataEmissao: string | null; // ISO date-time
  contratoLicitacaoVigencia: string | null; // ISO date-time
  itemId: string | null;
  itemDescricao: string | null;
  fabricanteNome: string | null;
  itemQuantidade: number;
  itemValorNegociado: number;
  valorTotal: number;
  itemPrecoFabrica: number;
  precoCompra: number;
  itemValorDesconto: number;
  itemValorDescontoCAP: number;
  qtdFaturada: number;
  saldo: number;
  contratoLicitacaoPrazo: number | null;
  tipoProdutoDescricao: string | null;
  representanteNome: string | null;
  contratoLicitacaoObservacoes: string | null;
  acaoJudicial: boolean;
  contratoStatusId: string | null;
  estabelecimentoRazaoSocial: string | null;
  contratoLicitacaoValidade: string | null;
  modalidadeLicitacaoId: number;
  clienteId: number;
  itemControlado: boolean;
  fabricanteId: number;
  fabricanteDescricao: string | null;
  representanteId: number;
}

export interface  LicitacaoFilterForm {
    vigenciaDe: "",
    vigenciaAte: "",    
    clienteIdDe: string;
    clienteIdAte: string;
    itemIdDe: string;
    itemIdAte: string;
    estabelecimento: { label: string; value: string } | null;
    estabelecimentoId: string;
    fabricante:{ fabricanteId: string; fabricanteNome: string } | null;
    fabricanteId:string;
    modalidade: { label: string; value: string } | null;
    modalidadeId:string;
    representanteNome: string;
    representante:{ representanteId: string; representanteNome: string } | null;
    pageNumber?:number;
    pageSize?:number;
}

export const  LicitacaoDefaultFilters:  LicitacaoFilterForm = {
    vigenciaDe: "",
    vigenciaAte: "",    
    clienteIdDe: "",
    clienteIdAte: "",
    itemIdDe: "",
    itemIdAte: "",
    estabelecimento:  null,
    estabelecimentoId: "",
    fabricante: {
      fabricanteId: "",
      fabricanteNome: "",
    },
    fabricanteId:"",
    modalidade:  null,
    modalidadeId:"",
    representanteNome: "",
    representante: {
      representanteId: "",
      representanteNome: "",
    }
};

