export interface FollowUpModel{
    followUpId: number;
    followUpResponsavel: string;
    followUpDataContato: string;
    followUpDataLembrete: string;
    pedidoId: number;
    usuarioId: string;
    followUpResponsavelNome: string;
    followUpTipoDescricao: string;
    clienteNome: string;
    unidadeNegocioId: string;
}

export interface FollowUpForm {
    followUpResponsavel?: string;
    followUpDataLembrete?: string;
    followUpTipo?: number;
    followUpOcorrencia?: string;
}
export const followUpInitialValue: FollowUpForm = {
    followUpResponsavel: "jose.neto.ext",
    followUpDataLembrete: "",
    followUpTipo: null,
    followUpOcorrencia: "",
};