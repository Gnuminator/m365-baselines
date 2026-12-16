---
source: https://learn.microsoft.com/intune-education/add-apps-ios
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "gnEquALGY9pcd0H4ithWMdrN03Q="
last_modified: Sat, 05 Dec 2026 20:44:55 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/add-apps-ios
sha256: e91d79590bb226efaf851fb23913991d2f0dc52b869852d4668fe45b380f8593
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add free apps from the iOS store - Intune for Education

Search for and add free apps from the iOS App Store to your app inventory. This article describes how to purchase free iOS apps so that you can view and assign them in the Intune for Education portal.

These instructions apply only to apps that are listed as free in the App Store. To add a paid app, see [Add VPP-purchased iOS apps to Intune](add-vpp-apps-ios).

## Recommendation: Set up VPP token

You don't need a VPP token to install free apps, but it's recommended. A VPP token lets you acquire all apps, including free ones, through the VPP store. Intune silently installs VPP-purchased apps on devices, and doesn't require an Apple ID to authenticate.

If you choose not to use a VPP token to purchase your app, you can only manage free apps in Intune for Education. The device user also needs to sign in with an Apple ID to install assigned apps.

## Add new iOS app

Follow these steps to add an iOS app to Intune for Education.

1. Sign in to Intune for Education.
2. Go to **Apps**.
3. Select **Add app**.
4. In the search box, type the full or partial name of an app.
5. Select the app &gt; **Select**.
6. Select **Save** to add the app to your Intune inventory.

## View app details in Intune for Education

Added apps appear in the app list. Select an app to view:

- **Overview**: Lists app name, publisher, and date you added it to Intune. Select the app name to see the app in iTunes.
- **Group assignments**: Lists all groups that are assigned the app. Change group assignments here or go to the details page for a specific group.
- **Install status details**: Shows details about the app's installation, such as the device it was assigned to. The status also lists last check-in time and if the installation was a success, failure, or still-in-progress.
