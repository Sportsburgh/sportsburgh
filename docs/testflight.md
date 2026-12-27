# TestFlight and App Store Connect

Use this checklist for the first Sportsburgh iPhone build. Bundle id: `com.sportsburgh.desk`. Ticket product id: `com.sportsburgh.desk.ticket.monthly`.

## 1. Build the iOS web bundle

```bash
npm install
npm run ios:bundle
npx cap open ios
```

Capacitor CLI 9.2 needs Node 24 or newer.

Confirm `apple/www/index.html` is the React app shell, not the old five-club static page.

## 2. Set the Apple team in Xcode

1. Open `ios/App/App.xcodeproj`.
2. Select the **App** target → **Signing & Capabilities**.
3. Set **Team** (`DEVELOPMENT_TEAM`) to the Sportsburgh Apple Developer team.
4. Confirm **In-App Purchase** is enabled. StoreKit is already linked.
5. For local IAP tests, keep the shared **App** scheme pointed at `Sportsburgh.storekit`.

## 3. Create the Ticket subscription in App Store Connect

1. Create the app with bundle id `com.sportsburgh.desk` if it does not exist.
2. Add an auto-renewable subscription:
   - Product ID: `com.sportsburgh.desk.ticket.monthly`
   - Reference name: Ticket Monthly
   - Duration: 1 month
   - Price: the App Store tier that matches the desk price
3. Add a subscription group named **Ticket**.
4. Fill in the localized display name and description.
5. Submit the product with the first binary, or clear it for TestFlight sandbox testers.

Until that product exists, test with the local StoreKit file in Simulator or a development-signed device.

## 4. Archive and upload to TestFlight

1. In Xcode, choose **Any iOS Device (arm64)**.
2. **Product → Archive**.
3. In Organizer, **Distribute App → App Store Connect → Upload**.
4. Wait for processing, then add internal testers in TestFlight.
5. On device, confirm the full desk loads, team pages route, live scores refresh, and Ticket shows the StoreKit price, **Buy**, and **Restore Purchases** with no PayPal link.

## 5. Privacy policy URL

App Store Connect requires a privacy policy URL before review. Host a page that says:

- Sportsburgh does not run its own account system in the iPhone app
- Live scores come from public ESPN feeds
- Ticket purchases are processed by Apple
- Ticket state stays on device

Paste that URL into App Store Connect → App Privacy and the version’s privacy policy field.

`ios/App/App/PrivacyInfo.xcprivacy` is already in the target. It declares UserDefaults (`CA92.1`) and file timestamps (`C617.1`) used by the Capacitor shell, with tracking off.

`ITSAppUsesNonExemptEncryption` is `false` in `Info.plist`.

## 6. Age rating and Ticket notes

Ticket talks about prediction apps, sportsbooks, and fantasy lookups. It does not take wagers.

When you complete the age-rating questionnaire:

- Mark **Gambling** / **Contests** honestly if Apple’s form treats sportsbook references as simulated gambling or contests
- Keep the Ticket copy: suggestions only, not a sportsbook, legal age required
- Do not add an external PayPal or web checkout link on iOS

Expect a 17+ rating if the questionnaire flags unrestricted web access or gambling-related references.

## 7. App Review reminders

- Restore Purchases must stay visible on the Ticket paywall
- Use the real StoreKit price from `Product.displayPrice`
- Provide a working demo account only if you later add login; the current iPhone app does not
- If PR #1 (owner-device bypass) is merged, App Store customers still see the paywall; Debug, Simulator, and TestFlight may unlock for the owner device
