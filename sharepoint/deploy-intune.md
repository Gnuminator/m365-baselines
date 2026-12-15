---
source: https://learn.microsoft.com/sharepoint/deploy-intune
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "STd4te0dM52XB5Ri3kKcUze4+6s="
last_modified: Fri, 04 Dec 2026 19:27:12 GMT
learn_updated_at: 2025-11-17T04:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/deploy-intune
sha256: 625aeb78028594292b3c04fd14280a79ed37c2820bacd69659f60cf40eafcc51
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy OneDrive apps using Intune - SharePoint in Microsoft 365

As an [Intune Administrator](/en-us/mem/intune/fundamentals/role-based-access-control), you can use Intune to deploy OneDrive apps. Before you begin deploying, make sure you review the planning information and deployment options in the [Plan file sync for SharePoint and OneDrive in Microsoft 365](plan-file-sync).

To deploy apps in Intune, you use the [Microsoft Intune admin center](https://intune.microsoft.com/?ref=AdminCenter#blade/Microsoft_Intune_DeviceSettings/AppsMenu/allApps).

## Deploy the OneDrive sync app to Windows devices

OneDrive is preinstalled on Windows 10 and later. You can choose to switch to [per-machine installation](per-machine-installation).

For info about configuring sync app settings using Intune, see [Configure settings with Intune](configure-sync-intune).

## Deploy the OneDrive app to iOS devices

There are two options for deploying the OneDrive app on iOS:

- **Apple VPP.** Using this option and deploying with device licensing, the app is installed without user interaction. For more information, see [How to manage iOS and macOS apps purchased through Apple Business Manager with Microsoft Intune](/en-us/mem/intune/apps/vpp-apps-ios).
- **iOS Store app.** Using this option doesn't require any connection to Apple Business Manager, however users will be prompted to enter their Apple ID password to install the app. For more information, see [Add iOS store apps to Microsoft Intune](/en-us/mem/intune/apps/store-apps-ios).

## Deploy the OneDrive app to Android devices

There are two options for deploying the OneDrive app on Android:

- [Add Managed Google Play apps to Android Enterprise devices with Intune](/en-us/mem/intune/apps/apps-add-android-for-work)
- [Add Android store apps to Microsoft Intune](/en-us/mem/intune/apps/store-apps-android).
    - Use **https://play.google.com/store/apps/details?id=com.microsoft.skydrive** as the Appstore URL.

## Deploy the OneDrive app to macOS devices

There are two options for deploying the OneDrive app using Intune:

- **Microsoft 365 Apps.** You can deploy Microsoft 365 apps including OneDrive with Intune. For more information, see [Assign Microsoft 365 to macOS devices with Microsoft Intune](/en-us/mem/intune/apps/apps-add-office365-macos).
- **Deploy a standalone PKG**
    1. Download the [app package (.pkg)](deploy-and-configure-on-macos)
    2. Deploy using [Add an unmanaged macOS PKG app to Microsoft Intune](/en-us/mem/intune/apps/macos-unmanaged-pkg)

For more information about OneDrive on macOS, see [Deploy and Configure OneDrive on macOS](deploy-and-configure-on-macos).
