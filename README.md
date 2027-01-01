# Bayanihan Ready PH

An offline-first emergency preparedness companion for Filipino households. This project is designed to work without accounts, a database, cloud storage, API keys, or billing setup.

## Included
- Responsive website and Android WebView app (Capacitor)
- Local-only go-bag checklist, family plan, and emergency contacts
- Quick safety guides for earthquakes, typhoons/flooding, fire, and severe bleeding
- Export local data to a JSON backup
- PWA manifest and service worker for offline caching when hosted over HTTPS
- GitHub Actions workflow to build a debug APK
- GitHub Actions workflow to deploy the website to GitHub Pages

## Privacy and limits
- The app saves checklist, contact, and family-plan details in the browser/app's local storage on that device.
- There is no account sync, remote backup, cloud database, or server-side storage.
- Export a backup before clearing browser/app data or uninstalling the app.
- Local storage is not encrypted. Do not store sensitive information on a shared or unlocked device.
- The app is a preparedness aid, not an emergency dispatch service or substitute for official instructions, professional medical care, or local responders.
- Emergency numbers and response availability can vary by area and network; verify locally.

## Build the Android APK with GitHub Actions
1. Create a GitHub repository (for example, `Bayanihan-Ready-PH`).
2. Extract this ZIP on your device/computer and upload the **contents** to the repository root. Do not upload the ZIP alone. The `.github/workflows/` folder must be preserved.
3. Commit to the `main` branch.
4. Open the repository's **Actions** tab and select **Build Bayanihan Ready PH APK**.
5. Choose **Run workflow**. Wait for the workflow to finish.
6. Open the completed workflow run and download the artifact named **BayanihanReadyPH-APK**. It contains `app-debug.apk`.

The APK is generated in GitHub Actions; this repository does not include a prebuilt APK. A successful build has not been verified merely by creating these source files. Debug APKs are for testing, not a signed Play Store release.

## Publish the website with GitHub Pages
1. In repository Settings → Pages, set the source to **GitHub Actions**.
2. Push to `main` or manually run **Deploy Bayanihan Ready PH Website** from Actions.
3. When the deploy workflow completes, open the website URL shown in the deployment summary.

The website workflow automatically sets the Vite base path for the repository's GitHub Pages URL.

## Run locally
Requirements: Node.js 20+
```sh
npm install
npm run dev
```

To create web assets:
```sh
npm run build
```

## Important
The content is general preparedness guidance and should be reviewed against current official Philippine guidance before relying on it. No feature in this starter app can call or dispatch emergency responders automatically.
