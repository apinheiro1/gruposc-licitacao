import axios, { AxiosRequestConfig } from "axios";
import { appConfig } from "@gruposc/env";

/** checklist apis */
export const licitacaoApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-checklist/api/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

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
export const apiBaseLicitacoesMutation = async <TResponse = unknown, TData = unknown>(
  requestConfig: AxiosRequestConfig<TData>
): Promise<TResponse> => {
  const response = await licitacaoApi.request<TResponse>(requestConfig);
  return response?.data;
};

/** aprovar empenho apis */
export const aprovarEmpenhoApi = axios.create({
  baseURL: `${appConfig.gatewayUrl}/licitacao-aprovar-empenho/api/v1/aprovar-empenho`,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Generic API base function for useQuery in TanStack
 */
export const apiBaseAprovarEmpenhoQuery = async <TResponse>(
  requestConfig: AxiosRequestConfig
): Promise<TResponse> => {
  const response = await aprovarEmpenhoApi.request<TResponse>(requestConfig);
  return response?.data;
};

/**
 * Generic API base function for useMutation in TanStack
 */
export const apiBaseAprovarEmpenhoMutation = async <TResponse = unknown, TData = unknown>(
  requestConfig: AxiosRequestConfig<TData>
): Promise<TResponse> => {
  const response = await aprovarEmpenhoApi.request<TResponse>(requestConfig);
  return response?.data;
};
