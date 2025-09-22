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
      estabelecimentos_cnpj: {
        ocx_vendas_licitacoes_dadosloja_visualizar: string;
        ocx_vendas_licitacoes_dadosloja_editar: string;
      };
      processo: {
        ocx_vendas_licitacoes_processo_visualizar: string;
        ocx_vendas_licitacoes_processo_criar: string;
        ocx_vendas_licitacoes_processo_editar: string;
      };
      signatario_proposta: {
        ocx_vendas_licitacoes_signatario_proposta_visualizar: string;
        ocx_vendas_licitacoes_signatario_proposta_criar: string;
        ocx_vendas_licitacoes_signatario_proposta_editar: string;
      };
      cadastro_checklist: {
        ocx_vendas_licitacoes_cadastrochecklist_visualizar: string;
        ocx_vendas_licitacoes_cadastrochecklist_criar: string;
        ocx_vendas_licitacoes_cadastrochecklist_editar: string;
        ocx_vendas_licitacoes_cadastrochecklist_excluir: string;
      };
      contratos: {
        ocx_vendas_licitacoes_contratos_visualizar: string;
        ocx_vendas_licitacoes_contratos_criar: string;
        ocx_vendas_licitacoes_contratos_editar: string;
      };
      importacao: {
        ocx_vendas_licitacoes_concorrentes_visualizar: string;
        ocx_vendas_licitacoes_concorrentes_criar: string;
        ocx_vendas_licitacoes_concorrentes_editar: string;
        ocx_vendas_licitacoes_concorrentes_excluir: string;
        ocx_vendas_licitacoes_concorrentes_upload: string;
      };
      pedido_vendas: {
        ocx_vendas_licitacoes_pedido_vendas_visualizar: string;
        ocx_vendas_licitacoes_pedido_vendas_cancelar: string;
        ocx_vendas_licitacoes_pedido_vendas_cadastrar: string;
        ocx_vendas_licitacoes_pedido_vendas_editar: string;
        ocx_vendas_licitacoes_pedido_vendas_exportar: string;
      };
      propostas: {
        ocx_vendas_licitacoes_proposta_visualizar: string;
        ocx_vendas_licitacoes_propostas_criar: string;
        ocx_vendas_licitacoes_propostas_editar: string;
        ocx_vendas_licitacoes_propostas_resumido: string;
        ocx_vendas_licitacoes_propostas_detalhado: string;
      };
      log_empenho: {
        ocx_financeiro_empenhos_log_visualizar: string;
        ocx_financeiro_empenhos_log_exportar: string;
      };
      relatorios_licitacao: {
        ocx_financeiro_empenhos_log_visualizar: string;
        ocx_financeiro_empenhos_log_exportar: string;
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
