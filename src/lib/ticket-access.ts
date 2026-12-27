/**
 * Shared Ticket unlock check.
 *
 * Keep paywall screens on this helper so the owner-device bypass in PR #1 can
 * pass `ownerBypass` from `usePaywallAccess()` without rewriting checkout.
 */
export function isTicketUnlocked(options: { paid: boolean; ownerBypass: boolean }) {
  return options.paid || options.ownerBypass;
}
