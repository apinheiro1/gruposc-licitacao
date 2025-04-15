import axios, { AxiosRequestConfig } from "axios";
import { appConfig } from "@gruposc/env";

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
