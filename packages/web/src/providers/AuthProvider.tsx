import { Auth0Provider, type Auth0ProviderOptions } from "@auth0/auth0-react";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const onRedirectCallback = (appState?: any) => {
    const { returnTo = "/", ...rest } = appState || {};
    try {
      const qs = new URLSearchParams();
      for (const [key, value] of Object.entries(rest)) {
        qs.set(key, value as string);
      }
      const returnToUrl = `${returnTo}?${qs.toString()}`;

      window.history.replaceState({}, "", returnToUrl);
      window.location.reload();
    } catch (error) {
      console.error("Error parsing returnTo URL", error);
    }
  };

  const props: Auth0ProviderOptions = {
    domain: import.meta.env.VITE_AUTH0_ISSUER_BASE_URL,
    clientId: import.meta.env.VITE_AUTH0_CLIENT_ID,
    authorizationParams: {
      redirect_uri: window.location.origin,
      audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      scope: "openid profile email offline_access",
    },
    cacheLocation: "localstorage",
    useRefreshTokens: true,
    onRedirectCallback,
  };

  return <Auth0Provider {...props}>{children}</Auth0Provider>;
}
