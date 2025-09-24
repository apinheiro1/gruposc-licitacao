import axios, { AxiosRequestConfig } from "axios";
import { appConfig } from "@gruposc/env";
import { authRequestInterceptor } from "@gruposc/auth";

/** checklist apis */
const licitacaoApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-checklist/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

licitacaoApi.interceptors.request.use(authRequestInterceptor);

const propostaApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-proposta/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

propostaApi.interceptors.request.use(authRequestInterceptor);

const pedidoApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-pedido/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

pedidoApi.interceptors.request.use(authRequestInterceptor);

/**
 * Generic API base function for useQuery in TanStack
 */
export const apiBaseLicitacoesQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await licitacaoApi.request<TResponse>(requestConfig);
  return response?.data;
};

/**
 * Generic API base function for useMutation in TanStack
 */
export const apiBaseLicitacoesMutation = async <
  TResponse = unknown,
  TData = unknown
>(
  requestConfig: AxiosRequestConfig<TData>
): Promise<TResponse> => {
  const response = await licitacaoApi.request<TResponse>(requestConfig);
  return response?.data;
};

export const apiBasePropostaMutation = async <
  TResponse = unknown,
  TData = unknown
>(
  requestConfig: AxiosRequestConfig<TData>
): Promise<TResponse> => {
  const response = await propostaApi.request<TResponse>(requestConfig);
  return response?.data;
};

/**
 * Generic API base function for useMutation in TanStack
 */
export const apiBaseContratoMutation = async <
  TResponse = unknown,
  TData = unknown
>(
  requestConfig: AxiosRequestConfig<TData>
): Promise<TResponse> => {
  const response = await contratoApi.request<TResponse>(requestConfig);
  return response?.data;
};

export const apiBasePedidoQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await pedidoApi.request<TResponse>(requestConfig);
  return response?.data;
};

/** aprovar empenho apis */
const aprovarEmpenhoApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-empenho/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

aprovarEmpenhoApi.interceptors.request.use(authRequestInterceptor);

const ordemCompraApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-relatorio-ordem-compra/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

ordemCompraApi.interceptors.request.use(authRequestInterceptor);

const logEmpenhoApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-relatorio-empenho/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

logEmpenhoApi.interceptors.request.use(authRequestInterceptor);

const importacaoProdutosConcorrentesApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-importacao-produtos-concorrentes/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

importacaoProdutosConcorrentesApi.interceptors.request.use(
  authRequestInterceptor
);

const importacaoConcorrentesApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-importacao-concorrentes/api/`,
  headers: {
    "Content-Type": "application/json",
  },
});

importacaoConcorrentesApi.interceptors.request.use(authRequestInterceptor);

const relatorioLicitacaoApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-relatorio-contrato/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

relatorioLicitacaoApi.interceptors.request.use(authRequestInterceptor);

const analistaResponsavelApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-analista-responsavel/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

analistaResponsavelApi.interceptors.request.use(authRequestInterceptor);

const responsavelProcessoApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-responsaveis-processo/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

responsavelProcessoApi.interceptors.request.use(authRequestInterceptor);

const signatarioApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-signatario-proposta/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

signatarioApi.interceptors.request.use(authRequestInterceptor);

const dadosLojaApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-dados-loja/api/`,
  headers: {
    "Content-Type": "application/json",
  },
});

dadosLojaApi.interceptors.request.use(authRequestInterceptor);

const aprovadoresContratoApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-contrato/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

aprovadoresContratoApi.interceptors.request.use(authRequestInterceptor);

const contratoApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-contrato/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

contratoApi.interceptors.request.use(authRequestInterceptor);

const itemPedidoApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/item-pedido/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

itemPedidoApi.interceptors.request.use(authRequestInterceptor);

const empenhoApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-empenho/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

empenhoApi.interceptors.request.use(authRequestInterceptor);

/**
 * Generic API base function for useQuery in TanStack
 */
export const apiBaseAprovarEmpenhoQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await aprovarEmpenhoApi.request<TResponse>(requestConfig);
  return response?.data;
};

export const apiBaseOrdemCompraQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await ordemCompraApi.request<TResponse>(requestConfig);
  return response?.data;
};

export const apiBaseLogempenhoQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await logEmpenhoApi.request<TResponse>(requestConfig);
  return response?.data;
};

export const apiBaseRelatorioLicitacaoQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await relatorioLicitacaoApi.request<TResponse>(
    requestConfig
  );
  return response?.data;
};

export const apiBaseimportacaoProdutosConcorrentesQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await importacaoProdutosConcorrentesApi.request<TResponse>(
    requestConfig
  );
  return response?.data;
};

export const apiBaseimportacaoConcorrentesQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await importacaoConcorrentesApi.request<TResponse>(
    requestConfig
  );
  return response?.data;
};

export const apiBaseanalistaResponsavelQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await analistaResponsavelApi.request<TResponse>(
    requestConfig
  );
  return response?.data;
};

export const apiBaseresponsavelProcessoQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await responsavelProcessoApi.request<TResponse>(
    requestConfig
  );
  return response?.data;
};

export const apiBasesignatarioQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await signatarioApi.request<TResponse>(requestConfig);
  return response?.data;
};

export const apiBasedadosLojaQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await dadosLojaApi.request<TResponse>(requestConfig);
  return response?.data;
};

export const apiBasePropostaQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await propostaApi.request<TResponse>(requestConfig);
  return response?.data;
};

export const apiBaseContratoQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await contratoApi.request<TResponse>(requestConfig);
  return response?.data;
};

export const apiBaseItemPedidoQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await itemPedidoApi.request<TResponse>(requestConfig);
  return response?.data;
};

/**
 * Generic API base function for useMutation in TanStack
 */
export const apiBaseimportacaoProdutosConcorrentesMutation = async <
  TResponse = unknown,
  TData = unknown
>(
  requestConfig: AxiosRequestConfig<TData>
): Promise<TResponse> => {
  const response = await aprovarEmpenhoApi.request<TResponse>(requestConfig);
  return response?.data;
};

/** importacao dados adicionais itens apis */
const importacaoDadosAdicionaisItensApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-importacao-info-item/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

importacaoDadosAdicionaisItensApi.interceptors.request.use(
  authRequestInterceptor
);

/**
 * Generic API base function for useQuery in TanStack
 */
export const apiBaseImportacaoDadosAdicionaisItensQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await importacaoDadosAdicionaisItensApi.request<TResponse>(
    requestConfig
  );
  return response?.data;
};

/**
 * Generic API base function for useMutation in TanStack
 */
export const apiBaseImportacaoDadosAdicionaisItensMutation = async <
  TResponse = unknown,
  TData = unknown
>(
  requestConfig: AxiosRequestConfig<TData>
): Promise<TResponse> => {
  const response = await importacaoDadosAdicionaisItensApi.request<TResponse>(
    requestConfig
  );
  return response?.data;
};
export const apiBaseimportacaoProdutosConcorrenteMutation = async <
  TResponse = unknown,
  TData = unknown
>(
  requestConfig: AxiosRequestConfig<TData>
): Promise<TResponse> => {
  const response = await importacaoProdutosConcorrentesApi.request<TResponse>(
    requestConfig
  );
  return response?.data;
};

export const apiBaseimportacaoConcorrenteMutation = async <
  TResponse = unknown,
  TData = unknown
>(
  requestConfig: AxiosRequestConfig<TData>
): Promise<TResponse> => {
  const response = await importacaoConcorrentesApi.request<TResponse>(
    requestConfig
  );
  return response?.data;
};

export const apiBaseanalistaResponsavelMutation = async <
  TResponse = unknown,
  TData = unknown
>(
  requestConfig: AxiosRequestConfig<TData>
): Promise<TResponse> => {
  const response = await analistaResponsavelApi.request<TResponse>(
    requestConfig
  );
  return response?.data;
};

export const apiBaseresponsavelProcessoMutation = async <
  TResponse = unknown,
  TData = unknown
>(
  requestConfig: AxiosRequestConfig<TData>
): Promise<TResponse> => {
  const response = await responsavelProcessoApi.request<TResponse>(
    requestConfig
  );
  return response?.data;
};

export const apiBasesignatarioMutation = async <
  TResponse = unknown,
  TData = unknown
>(
  requestConfig: AxiosRequestConfig<TData>
): Promise<TResponse> => {
  const response = await signatarioApi.request<TResponse>(requestConfig);
  return response?.data;
};

export const apiBasedadosLojaMutation = async <
  TResponse = unknown,
  TData = unknown
>(
  requestConfig: AxiosRequestConfig<TData>
): Promise<TResponse> => {
  const response = await dadosLojaApi.request<TResponse>(requestConfig);
  return response?.data;
};

export const apiBaseAprovadoresContratoQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await aprovadoresContratoApi.request<TResponse>(
    requestConfig
  );
  return response?.data;
};

export const apiBaseAprovadoresEmpenhoQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await empenhoApi.request<TResponse>(requestConfig);
  return response?.data;
};
