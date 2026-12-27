# Owner device paywall bypass

Sportsburgh unlocks every paywall on the developer/owner device. Ticket and any
later paywall should call `usePaywallAccess()` from `@/lib/paywall`.

## What unlocks automatically

- Local Vite dev builds
- Xcode Debug builds
- The iOS Simulator
- TestFlight installs (sandbox receipt)
- An iPhone that already stored the owner mark in the Keychain
- A Production / App Store iPhone whose `identifierForVendor` is listed in
  `VITE_OWNER_DEVICE_IDS` or `SBOwnerDeviceIDs`

A normal App Store customer still sees the paywall.

## One-time setup for the owner's iPhone

The usual path needs no extra prompt:

1. Install Sportsburgh on the iPhone from Xcode (Debug) or TestFlight.
2. Open the app once. Paywalls unlock, and the owner mark is saved in the
   Keychain.
3. Later App Store builds on that same iPhone keep the Keychain mark and stay
   unlocked.

If the App Store build is installed first, register the phone:

1. Run a Debug build once and copy `Sportsburgh owner device vendor id` from
   the Xcode console.
2. Set `VITE_OWNER_DEVICE_IDS` for the web build, and/or put the same id in
   `SBOwnerDeviceIDs` in `ios/App/App/Info.plist`.
3. Rebuild.

`identifierForVendor` can change if every Sportsburgh app is deleted from the
phone. Run Debug or TestFlight once again, or update the configured id.

## Optional web secret

For a production website opened in Safari, set `VITE_OWNER_TOKEN_HASH` to the
SHA-256 hex of a private secret, then register that browser once:

```js
await window.__sportsburghRegisterOwner("your-secret")
```

The proof stays in that browser. Do not put the raw secret in the repo or in a
query string.
