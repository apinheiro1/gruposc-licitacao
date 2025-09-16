declare module "@gruposc/auth" {
  import { PropsWithChildren, FC, JSX } from "react";
  import { AuthProviderProps } from "react-oidc-context";
  import { User, UserManager } from "oidc-client-ts";

  export function GrupoSCAuthProvider(
    props: PropsWithChildren<{
      userManager?: UserManager;
      skipSigninCallback?: boolean;
    }>
  ): JSX.Element;
  export function useGrupoSCAuth(): AuthProviderProps;
  export const RequireAuth: FC<{ children: JSX.Element }>;
  export function OidcCallback(): JSX.Element;
  export const userManager: UserManager;
  export function useSignOut(): () => void;
  export const useUserManager: () => {
    getCurrentUser(): User | null;
  };
}