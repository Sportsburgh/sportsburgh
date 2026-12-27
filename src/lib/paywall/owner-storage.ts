const PROOF_KEY = "sportsburgh.owner.proof";

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

export function readStoredOwnerProof(): string | null {
  if (!canUseStorage()) return null;
  try {
    return window.localStorage.getItem(PROOF_KEY);
  } catch {
    return null;
  }
}

export function writeStoredOwnerProof(proof: string): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(PROOF_KEY, proof);
  } catch {
    // Private mode can block storage; native Keychain still covers the iPhone app.
  }
}
