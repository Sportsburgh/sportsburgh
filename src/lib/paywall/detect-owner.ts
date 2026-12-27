import {
  isOwnerDevice,
  parseDeviceIds,
  parseTokenHash,
  sha256Hex,
  storedOwnerMatches,
  type OwnerSignals,
} from "./owner-access";
import { persistNativeOwner, readNativeOwnerStatus } from "./native-owner";
import { readStoredOwnerProof, writeStoredOwnerProof } from "./owner-storage";

function configuredDeviceIds(): string[] {
  return parseDeviceIds(import.meta.env.VITE_OWNER_DEVICE_IDS);
}

function configuredTokenHash(): string {
  return parseTokenHash(import.meta.env.VITE_OWNER_TOKEN_HASH);
}

async function collectSignals(): Promise<OwnerSignals> {
  const native = await readNativeOwnerStatus();
  const tokenHash = configuredTokenHash();
  return {
    devBuild: Boolean(import.meta.env.DEV),
    nativeDebug: native?.debug ?? false,
    simulator: native?.simulator ?? false,
    testFlight: native?.testFlight ?? false,
    vendorId: native?.vendorId ?? null,
    keychainOwner: native?.keychainOwner ?? false,
    configuredOwner: native?.configuredOwner ?? false,
    storedOwner: storedOwnerMatches(readStoredOwnerProof(), tokenHash),
    configuredDeviceIds: configuredDeviceIds(),
  };
}

async function rememberOwner(signals: OwnerSignals): Promise<void> {
  const tokenHash = configuredTokenHash();
  if (tokenHash && signals.storedOwner) writeStoredOwnerProof(tokenHash);
  if (
    signals.nativeDebug ||
    signals.simulator ||
    signals.testFlight ||
    signals.keychainOwner ||
    signals.configuredOwner ||
    (signals.vendorId != null &&
      signals.configuredDeviceIds.includes(signals.vendorId.trim().toLowerCase()))
  ) {
    await persistNativeOwner();
  }
}

export async function detectOwnerDevice(): Promise<boolean> {
  const signals = await collectSignals();
  const owner = isOwnerDevice(signals);
  if (owner) await rememberOwner(signals);
  return owner;
}

export async function registerOwnerSecret(secret: string): Promise<boolean> {
  const tokenHash = configuredTokenHash();
  if (!tokenHash || !secret) return false;
  const proof = await sha256Hex(secret);
  if (proof !== tokenHash) return false;
  writeStoredOwnerProof(proof);
  await persistNativeOwner();
  return true;
}
