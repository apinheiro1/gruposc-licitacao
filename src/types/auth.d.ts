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
      analista: {
        ocx_vendas_licitacoes_analistas_visualizar: string;
        ocx_vendas_licitacoes_analistas_criar: string;
        ocx_vendas_licitacoes_analistas_editar: string;
      };
      dados_loja: {
        ocx_vendas_licitacoes_dados_loja_visualizar: string;
        ocx_vendas_licitacoes_dados_loja_editar: string;
      };
      processo: {
        ocx_vendas_licitacoes_processo_visualizar: string;
        ocx_vendas_licitacoes_processo_criar: string;
        ocx_vendas_licitacoes_processo_editar: string;
      };
      signatario: {
        ocx_vendas_licitacoes_signatario_visualizar: string;
        ocx_vendas_licitacoes_signatario_criar: string;
        ocx_vendas_licitacoes_signatario_editar: string;
      };
      checklist: {
        ocx_vendas_licitacoes_cadastrochecklist_visualizar: string;
        ocx_vendas_licitacoes_cadastrochecklist_criar: string;
        ocx_vendas_licitacoes_cadastrochecklist_editar: string;
        ocx_vendas_licitacoes_cadastrochecklist_excluir: string;
      };
      contrato: {
        ocx_vendas_licitacoes_contrato_visualizar: string;
        ocx_vendas_licitacoes_contrato_criar: string;
        ocx_vendas_licitacoes_contrato_editar: string;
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
