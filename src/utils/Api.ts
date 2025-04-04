import axios from "axios";
import { appConfig } from "@gruposc/env";

export const createScopedApi = (prefix: string) => {
  return axios.create({
    baseURL: `${appConfig.gatewayUrl}${prefix}`,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
