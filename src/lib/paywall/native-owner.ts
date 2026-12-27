import type { NativeOwnerStatus } from "./owner-access";

type OwnerDevicePlugin = {
  getStatus(): Promise<NativeOwnerStatus>;
  persistOwner(): Promise<void>;
};

function asBoolean(value: unknown): boolean {
  return value === true;
}

function asVendorId(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

export async function readNativeOwnerStatus(): Promise<NativeOwnerStatus | null> {
  if (typeof window === "undefined") return null;
  try {
    const { Capacitor, registerPlugin } = await import("@capacitor/core");
    if (!Capacitor.isNativePlatform()) return null;
    const plugin = registerPlugin<OwnerDevicePlugin>("OwnerDevice");
    const status = await plugin.getStatus();
    return {
      debug: asBoolean(status.debug),
      simulator: asBoolean(status.simulator),
      testFlight: asBoolean(status.testFlight),
      vendorId: asVendorId(status.vendorId),
      keychainOwner: asBoolean(status.keychainOwner),
      configuredOwner: asBoolean(status.configuredOwner),
    };
  } catch {
    return null;
  }
}

export async function persistNativeOwner(): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    const { Capacitor, registerPlugin } = await import("@capacitor/core");
    if (!Capacitor.isNativePlatform()) return;
    const plugin = registerPlugin<OwnerDevicePlugin>("OwnerDevice");
    await plugin.persistOwner();
  } catch {
    // Web and non-plugin shells keep going with in-memory / local proof only.
  }
}
