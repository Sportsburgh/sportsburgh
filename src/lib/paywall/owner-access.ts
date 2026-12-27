export type NativeOwnerStatus = {
  debug: boolean;
  simulator: boolean;
  testFlight: boolean;
  vendorId: string | null;
  keychainOwner: boolean;
  configuredOwner: boolean;
};

export type OwnerSignals = {
  devBuild: boolean;
  nativeDebug: boolean;
  simulator: boolean;
  testFlight: boolean;
  vendorId: string | null;
  keychainOwner: boolean;
  configuredOwner: boolean;
  storedOwner: boolean;
  configuredDeviceIds: string[];
};

export function normalizeDeviceId(value: string): string {
  return value.trim().toLowerCase();
}

export function parseDeviceIds(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map(normalizeDeviceId)
    .filter((id) => id.length > 0);
}

export function parseTokenHash(raw: string | undefined): string {
  return (raw ?? "").trim().toLowerCase();
}

export function isOwnerDevice(signals: OwnerSignals): boolean {
  if (signals.devBuild) return true;
  if (signals.nativeDebug) return true;
  if (signals.simulator) return true;
  if (signals.testFlight) return true;
  if (signals.keychainOwner) return true;
  if (signals.configuredOwner) return true;
  if (signals.storedOwner) return true;
  if (!signals.vendorId) return false;
  const vendorId = normalizeDeviceId(signals.vendorId);
  return signals.configuredDeviceIds.includes(vendorId);
}

export function storedOwnerMatches(storedProof: string | null, tokenHash: string): boolean {
  if (!tokenHash || !storedProof) return false;
  return storedProof.trim().toLowerCase() === tokenHash;
}

export async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
