declare module "@gruposc/auth" {
  import { PropsWithChildren, FC } from "react";
  import { AuthProviderProps } from "react-oidc-context";
  import { UserManager } from "oidc-client-ts";

  export interface RoleConstantsType {
    licitacao: {
      aprovar_empenho: {
        ocx_vendas_licitacoes_aprovar_empenho_visualizar: string;
        ocx_vendas_licitacoes_aprovar_empenho_aprovar: string;
        ocx_vendas_licitacoes_aprovar_empenho_reprovar: string;
        ocx_vendas_licitacoes_aprovar_empenho_exportar: string;
        ocx_vendas_licitacoes_aprovar_empenho_log_visualizar: string;
      };
      importacao: {
        ocx_vendas_licitacoes_concorrentes_visualizar: string;
        ocx_vendas_licitacoes_concorrentes_criar: string;
        ocx_vendas_licitacoes_concorrentes_editar: string;
        ocx_vendas_licitacoes_concorrentes_excluir: string;
        ocx_vendas_licitacoes_concorrentes_upload: string;
      };
    };
  }

  export function GrupoSCAuthProvider(
    props: PropsWithChildren<{
      userManager?: UserManager;
      skipSigninCallback?: boolean;
    }>
  ): JSX.Element;
  export function useGrupoSCAuth(): AuthProviderProps;
  export function authRequestInterceptor(): Promise<AxiosRequestConfig>;
  export function usePermission(): (role: string) => boolean;
  export declare function useRolePermissions<T extends string>(
    roles: RoleMap<T>
  ): UseRolePermissionsResult<T>;
  export const useUserManager: () => {
    hasPermission: (role: string) => Promise<boolean>;
    getCurrentUser(): User | null;
  };
  export const RequireAuth: FC<{ children: JSX.Element }>;
  export const userManager: UserManager;
  export const roleConstants: RoleConstantsType;
  export const RouteGuard: FC<{ children: JSX.Element; role: string }>;
}
