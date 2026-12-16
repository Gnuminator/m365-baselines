---
source: https://learn.microsoft.com/intune/app-management
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "0vGdKJJ1CvW6YvqPSgaGr06ngww="
last_modified: Fri, 04 Dec 2026 08:43:40 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/app-management/
sha256: c211778cbe7671b7eb05113e28bba108c2b496f323e5dd125be75576acf6caa8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Application management

Deploy, configure, and monitor applications across your managed devices with Microsoft Intune.

## Get started with app management

### Overview

- [What is app management in Microsoft Intune?](overview)
- [Add apps to Microsoft Intune](deployment/)

### Concept

- [App lifecycle overview](lifecycle)

### How-To Guide

- [Discovered apps](discovered-apps)

### Reference

- [Intune protected apps](ref-protected-apps)

## Deploy Win32 and LOB apps

### Concept

- [Win32 app management overview](deployment/win32)

### How-To Guide

- [Prepare a Win32 app for upload (create the .intunewin package)](deployment/create-win32-package)
- [Add and assign Win32 apps](deployment/add-win32)
- [Add a Windows LOB app](deployment/add-lob-windows)
- [Configure Win32 app supersedence](deployment/configure-win32-supersedence)
- [Add a macOS LOB app](deployment/add-lob-macos)
- [Deploy Windows update packages](deployment/deploy-win32-update-package)
- [Add an Android LOB app](deployment/add-lob-android)

## Deploy store and Microsoft 365 apps

### How-To Guide

- [Add Microsoft 365 apps for Windows](deployment/add-microsoft-365-windows)
- [Manage Apple volume-purchased apps](deployment/manage-vpp-apple)
- [Add managed Google Play apps](deployment/add-managed-google-play)
- [Deploy Windows apps](deployment/deploy-windows)
- [Add Microsoft Store apps](deployment/add-microsoft-store)

## Enterprise app catalog and volume licensing

### How-To Guide

- [Enterprise App Management overview](deployment/enterprise-app-management)
- [Add an Enterprise App Catalog app](deployment/add-enterprise-catalog-app)
- [Guided update supersedence](deployment/update-enterprise-supersedence)
- [Manage volume-purchased apps and books](deployment/manage-volume-purchased)

## Deploy Company Portal and macOS apps

### How-To Guide

- [Add the Company Portal app for macOS](deployment/add-company-portal-macos)
- [Add an unmanaged macOS PKG app](deployment/add-unmanaged-pkg-macos)
- [Add a macOS DMG app](deployment/add-dmg-macos)
- [Add the Windows Company Portal app](deployment/add-company-portal-windows)
- [Add the Company Portal app for Autopilot](deployment/add-company-portal-autopilot)

## Configure apps

### Overview

- [App configuration policies overview](configuration/overview)

### How-To Guide

- [Configure Microsoft Edge for iOS/Android](configuration/configure-edge-ios-android)
- [Configure managed Android devices](configuration/configure-managed-android)
- [Configure managed iOS/iPadOS devices](configuration/configure-managed-ios)
- [Configure the Managed Home Screen](configuration/configure-managed-home-screen)
- [Configure the Company Portal app](configuration/configure-company-portal)
- [Configure Outlook for iOS/Android](configuration/configure-outlook)

## Protect app data

### Overview

- [App protection policies overview](protection/overview)

### How-To Guide

- [Create an app protection policy](protection/create-policy)
- [App protection without enrollment (MAM-WE)](protection/mam-without-enrollment)
- [Selectively wipe app data](protection/wipe-corporate-data)

### Reference

- [iOS/iPadOS app protection settings](protection/ref-settings-ios)
- [Android app protection settings](protection/ref-settings-android)
- [Windows app protection settings](protection/ref-settings-windows)
- [App protection FAQ](protection/mam-faq)

## Assign, monitor, and troubleshoot apps

### How-To Guide

- [Assign apps to groups](deployment/assign-groups)
- [Include and exclude app assignments](deployment/configure-assignment-scope)
- [Monitor app information and assignments](monitor-assignments)
- [Troubleshoot Win32 apps](deployment/troubleshoot-win32)
