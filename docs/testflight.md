# TestFlight and App Store Connect

Use this checklist for the first Sportsburgh iPhone build. Bundle id: `com.sportsburgh.desk`. Ticket product id: `com.sportsburgh.desk.ticket.monthly`.

The `staging` branch can upload to TestFlight automatically through GitHub Actions. Add the secrets below, then push to `staging` or run the **iOS TestFlight** workflow by hand.

## GitHub Actions secrets

Add these under the GitHub repository: **Settings → Secrets and variables → Actions → New repository secret**.

| Secret | Where to get it |
| --- | --- |
| `APPLE_TEAM_ID` | [Apple Developer Membership](https://developer.apple.com/account) → **Membership details** → **Team ID**. It is a 10-character value such as `A1B2C3D4E5`. |
| `APP_STORE_CONNECT_API_KEY_ID` | [App Store Connect](https://appstoreconnect.apple.com) → **Users and Access** → **Integrations** → **App Store Connect API** → **Team Keys**. Create a key, then copy the **Key ID**. |
| `APP_STORE_CONNECT_ISSUER_ID` | Same **App Store Connect API** page. Copy the **Issuer ID** shown above the keys list. |
| `APP_STORE_CONNECT_API_KEY_BASE64` | Download the `.p8` file when you create the key. Apple lets you download it once. Encode it with `base64 -i AuthKey_XXXXXXXXXX.p8 \| tr -d '\n'` and paste the single-line result. |
| `IOS_DISTRIBUTION_CERT_BASE64` | Optional. Needed only if the API key cannot use Apple cloud-managed signing. Export an **Apple Distribution** certificate from Keychain Access as a `.p12`, then `base64 -i dist.p12 \| tr -d '\n'`. |
| `IOS_DISTRIBUTION_CERT_PASSWORD` | Optional. The password you set when exporting that `.p12`. Provide it together with `IOS_DISTRIBUTION_CERT_BASE64`. |

Create the App Store Connect API key with the **Admin** role if you want the workflow to use Apple cloud-managed signing and skip the distribution-certificate secrets. An **App Manager** key works when you also add the two optional certificate secrets.

If a required secret is missing, the workflow stops immediately and prints the missing names instead of a cryptic Xcode signing error.

## First automatic TestFlight upload

1. In App Store Connect, create the Sportsburgh app if it does not exist. Use bundle id `com.sportsburgh.desk`.
2. Add the four required GitHub Secrets above.
3. Push this `staging` branch, or open **Actions → iOS TestFlight → Run workflow**.
4. Wait for the **Build, sign, and upload to TestFlight** job to finish. The build number is `github.run_number`, so every upload is unique.
5. In App Store Connect, open **TestFlight** and wait until the new build finishes processing.
6. Add yourself as an internal tester if you are not already on the team.
7. On the iPhone 17 Pro, install **TestFlight** from the App Store, sign in with the same Apple ID, and install Sportsburgh.
8. Open the app and confirm the full desk loads, team pages route, live scores refresh, and Ticket shows the StoreKit price, **Buy**, and **Restore Purchases**.

## 1. Build the iOS web bundle locally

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

## 4. Archive and upload to TestFlight from Xcode

Use this path when you want a local archive instead of GitHub Actions.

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
- App Store customers still see the paywall. Debug, Simulator, and TestFlight may unlock for the owner device.
