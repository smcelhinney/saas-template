import { type ComponentType, type ReactNode } from "react";

import { AuthProvider } from "@/providers/AuthProvider";
import { QueryProvider } from "@/providers/QueryProvider";

type Provider = ComponentType<{ children: ReactNode }>;

// Compose multiple providers into a single component
function composeProviders(...providers: Provider[]) {
  return providers.reduce<ComponentType<{ children: ReactNode }>>(
    (AccumulatedProviders, CurrentProvider) =>
      ({ children }) => (
        <AccumulatedProviders>
          <CurrentProvider>{children}</CurrentProvider>
        </AccumulatedProviders>
      ),
    ({ children }) => <>{children}</>
  );
}

const providers: Provider[] = [AuthProvider, QueryProvider];

export const AppProviders = composeProviders(...providers);
