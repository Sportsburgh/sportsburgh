# Sportsburgh

Pittsburgh sports desk for the Steelers, Penguins, Pirates, Pitt Panthers, Riverhounds, and nearby college clubs. The same React app runs on the web and inside the iPhone Capacitor shell.

## What you get

- Live club records, score lines, and Steelers roster notes from ESPN’s public feeds
- Team pages, college boards, and the Ticket cheat sheet
- Web Ticket checkout through PayPal
- iPhone Ticket checkout through Apple In-App Purchase (StoreKit 2)

## Web

```bash
npm install
npm run dev
```

Production web build:

```bash
npm run typecheck
npm run build
```

## iPhone / TestFlight

The iOS app bundles the full Sportsburgh React desk, not the old five-club static page.

```bash
npm install
npm run ios:bundle
npx cap open ios
```

Capacitor CLI 9.2 needs Node 24 or newer.

`npm run ios:bundle` builds the SPA into `apple/www` and syncs it into the Capacitor iOS project.

Then follow [docs/testflight.md](docs/testflight.md) for signing, the StoreKit product, TestFlight upload, privacy policy, and Ticket age-rating notes.

Pushes to `staging` run `.github/workflows/ios-testflight.yml` and upload a signed build to TestFlight after the App Store Connect secrets in that doc are set.

Local In-App Purchase testing uses `ios/App/Sportsburgh.storekit` with product id `com.sportsburgh.desk.ticket.monthly`.

## Ticket

Ticket is a paid cheat sheet. It does not place bets.

- Browser: PayPal
- Native iOS: App Store subscription, with Restore Purchases

Owner-device unlocks, if you use that workflow, stay on the shared Ticket access check so a paywall bypass can wrap the same `paid` / owner flags.
