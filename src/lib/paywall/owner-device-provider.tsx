import { useEffect, useMemo, useState, type ReactNode } from "react";
import { detectOwnerDevice, registerOwnerSecret } from "./detect-owner";
import { OwnerDeviceContext, type OwnerDeviceState } from "./owner-device-context";

export function OwnerDeviceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<OwnerDeviceState>(() => ({
    ready: Boolean(import.meta.env.DEV),
    active: Boolean(import.meta.env.DEV),
  }));

  useEffect(() => {
    let cancelled = false;
    void detectOwnerDevice().then((active) => {
      if (!cancelled) setState({ ready: true, active });
    });
    if (configuredRegisterHook()) {
      window.__sportsburghRegisterOwner = async (secret: string) => {
        const ok = await registerOwnerSecret(secret);
        if (ok && !cancelled) setState({ ready: true, active: true });
        return ok;
      };
    }
    return () => {
      cancelled = true;
      if (window.__sportsburghRegisterOwner) delete window.__sportsburghRegisterOwner;
    };
  }, []);

  const value = useMemo(() => state, [state]);
  return <OwnerDeviceContext.Provider value={value}>{children}</OwnerDeviceContext.Provider>;
}

function configuredRegisterHook(): boolean {
  return Boolean((import.meta.env.VITE_OWNER_TOKEN_HASH ?? "").trim());
}

declare global {
  interface Window {
    __sportsburghRegisterOwner?: (secret: string) => Promise<boolean>;
  }
}
