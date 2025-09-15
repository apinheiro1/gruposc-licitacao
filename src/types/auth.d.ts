declare module "@gruposc/auth" {
  import { PropsWithChildren, FC } from "react";
  import { AuthProviderProps } from "react-oidc-context";
  import { UserManager } from "oidc-client-ts";

  export interface RoleConstantsType {
    vmi: {
      cadastro: {
        premissas: {
          vmi_cadastro_premissas_visualizar: string;
          vmi_cadastro_premissas_criar: string;
          vmi_cadastro_premissas_editar: string;
          vmi_cadastro_premissas_remover: string;
          vmi_cadastro_premissas_importacao_em_massa: string;
        };
        expurgo: {
          vmi_cadastro_expurgo_visualizar: string;
          vmi_cadastro_expurgo_criar: string;
          vmi_cadastro_expurgo_editar: string;
          vmi_cadastro_expurgo_remover: string;
          vmi_cadastro_expurgo_importacao_em_massa: string;
        };
        parametro_da_industria: {
          cadastro_grupo: {
            vmi_cadastro_parametro_da_industria_cadastro_grupo_visualizar: string;
            vmi_cadastro_parametro_da_industria_cadastro_grupo_criar: string;
            vmi_cadastro_parametro_da_industria_cadastro_grupo_editar: string;
          };
          agrupamento: {
            vmi_cadastro_parametro_da_industria_agrupamento_visualizar: string;
            vmi_cadastro_parametro_da_industria_agrupamento_criar: string;
            vmi_cadastro_parametro_da_industria_agrupamento_editar: string;
            vmi_cadastro_parametro_da_industria_agrupamento_remover: string;
            vmi_cadastro_parametro_da_industria_agrupamento_importacao_em_massa: string;
          };
        };
        pgr_e_unidades: {
          vmi_cadastro_pgr_e_unidades_visualizar: string;
          vmi_cadastro_pgr_e_unidades_criar: string;
          vmi_cadastro_pgr_e_unidades_editar: string;
          vmi_cadastro_pgr_e_unidades_remover: string;
        };
        valor_minimo_pedido: {
          vmi_cadastro_valor_minimo_pedido_visualizar: string;
          vmi_cadastro_valor_minimo_pedido_editar: string;
        };
        condicao_de_pagamento: {
          vmi_cadastro_condicao_de_pagamento_visualizar: string;
          vmi_cadastro_condicao_de_pagamento_criar: string;
          vmi_cadastro_condicao_de_pagamento_editar: string;
          vmi_cadastro_condicao_de_pagamento_remover: string;
        };
        mensagem_padrao: {
          vmi_cadastro_mensagem_padrao_visualizar: string;
          vmi_cadastro_mensagem_padrao_criar: string;
          vmi_cadastro_mensagem_padrao_editar: string;
          vmi_cadastro_mensagem_padrao_remover: string;
        };
        motivo_excecao: {
          vmi_cadastro_motivo_excecao_visualizar: string;
          vmi_cadastro_motivo_excecao_criar: string;
          vmi_cadastro_motivo_excecao_editar: string;
          vmi_cadastro_motivo_excecao_remover: string;
        };
        produto_oncoclinicas: {
          vmi_cadastro_produto_oncoclinicas_visualizar: string;
          vmi_cadastro_produto_oncoclinicas_criar: string;
          vmi_cadastro_produto_oncoclinicas_editar: string;
          vmi_cadastro_produto_oncoclinicas_remover: string;
          vmi_cadastro_produto_oncoclinicas_importacao_em_massa: string;
        };
      };
      limpeza_de_base: {
        vmi_limpeza_de_base_visualizar: string;
        vmi_limpeza_de_base_excluir_dados: string;
      };
      relatorios: {
        acompanhamento_dos_processos: {
          vmi_relatorios_acompanhamento_dos_processos_visualizar: string;
          vmi_relatorios_acompanhamento_dos_processos_download: string;
        };
        expurgo_demanda_transito: {
          vmi_relatorios_expurgo_demanda_transito_visualizar: string;
          vmi_relatorios_expurgo_demanda_transito_download: string;
        };
        log_dos_expurgos: {
          vmi_relatorios_log_dos_expurgos_visualizar: string;
          vmi_relatorios_log_dos_expurgos_download: string;
        };
        parametro_da_industria: {
          vmi_relatorios_parametro_da_industria_visualizar: string;
          vmi_relatorios_parametro_da_industria_download: string;
        };
        log_parametro_da_industria: {
          vmi_relatorios_log_parametro_da_industria_visualizar: string;
          vmi_relatorios_log_parametro_da_industria_download: string;
        };
        premissas: {
          vmi_relatorios_premissas_visualizar: string;
          vmi_relatorios_premissas_download: string;
        };
        log_premissas: {
          vmi_relatorios_log_premissas_visualizar: string;
          vmi_relatorios_log_premissas_download: string;
        };
      };
      cockpit: {
        faturamento: {
          cockpit_faturamento_visualizacao: string;
          cockpit_faturamento_abrir_pedido_de_faturamento: string;
          cockpit_faturamento_reenviar_fidelize: string;
          cockpit_faturamento_abrir_itens_vmi: string;
          cockpit_faturamento_dados_itens_acoes: string;
        };
        pedido_e_ressuprimento: {
          cockpit_pedido_e_ressuprimento_visualizacao: string;
          cockpit_pedido_e_ressuprimento_dados_dos_itens_acoes: string;
          cockpit_pedido_e_ressuprimento_abrir_pedido_remessa: string;
          cockpit_pedido_e_ressuprimento_abrir_politica_de_estoque: string;
          cockpit_pedido_e_ressuprimento_abrir_itens_do_vmi: string;
        };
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
