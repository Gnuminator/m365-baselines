---
source: https://learn.microsoft.com/intune/device-enrollment
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "LfC9LQc3TQJl/mSQXHtI/eeJ+qQ="
last_modified: Fri, 04 Dec 2026 08:29:13 GMT
learn_updated_at: 2026-11-12T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-enrollment/
sha256: 3c6267fc2d5300f47633409282361c48615d13f25da4ac613b613b26e41076a1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Device enrollment

Enroll devices in Microsoft Intune so they can receive the policies and profiles you configure. Learn about enrollment methods for each platform and how to configure enrollment settings.

## Get started with device enrollment

### Overview

- [Device enrollment guide](guide)

### Concept

- [Understand Intune and Microsoft Entra device limit restrictions](limits-intune-entra)
- [Overview of enrollment restrictions](restrictions)

### How-To Guide

- [Enroll devices in Intune](enroll-devices)
- [Enroll devices using a device enrollment manager account](setup-enrollment-manager)
- [Linux device enrollment guide](guide-linux)

## Enroll iOS/iPadOS devices

### Overview

- [iOS/iPadOS device enrollment guide](apple/guide-ios-ipados)

### Concept

- [Overview of automated device enrollment for Apple devices](apple/overview-automated-enrollment-apple)

### How-To Guide

- [Get an Apple MDM Push certificate for Intune](apple/create-mdm-push-certificate)
- [Set up an Apple token for automated enrollment](apple/setup-apple-token)
- [Set up automated device enrollment (ADE) for iOS/iPadOS](apple/setup-automated-ios)
- [Set up account driven Apple User Enrollment](apple/setup-account-driven-user)
- [Set up Apple Configurator enrollment](apple/setup-configurator-ios)
- [Set up web-based device enrollment for iOS/iPadOS](apple/setup-web-based-ios)

## Enroll macOS devices

### Overview

- [macOS device enrollment guide](apple/guide-macos)

### Concept

- [Choose a macOS enrollment method](apple/methods-macos)
- [Overview of automated device enrollment for macOS](apple/overview-automated-enrollment-macos)

### How-To Guide

- [Set up automated device enrollment (ADE) for macOS](apple/setup-automated-macos)
- [Set up a macOS token for automated enrollment](apple/setup-macos-token)
- [Manage Apple device enrollment tokens for macOS](apple/manage-devices-tokens-macos)

## Enroll Android devices

### Concept

- [Android device enrollment guide](android/guide)

### How-To Guide

- [Connect Intune account to managed Google Play account](android/connect-managed-google-play)
- [Set up Android Enterprise dedicated devices](android/setup-dedicated)
- [Set up Android Enterprise corporate-owned work profile](android/setup-corporate-work-profile)
- [Set up Android Enterprise fully managed devices](android/setup-fully-managed)
- [Use device staging for Android](android/device-staging)

## Enroll Windows devices

### Concept

- [Windows device enrollment guide](windows/guide)

### How-To Guide

- [Enable MDM automatic enrollment for Windows](windows/enable-automatic-mdm)
- [Set up the Windows Enrollment Status Page](windows/setup-status-page)
- [Set up automatic enrollment in Intune](windows/quickstart-automatic-mdm)
- [Enroll a Windows device](windows/quickstart-first-device)
- [Enable backup and restore for Windows enrollment](windows/enable-backup-restore)
- [Bulk enrollment for Windows devices](windows/create-bulk-package)
- [Enable autodiscovery of Intune enrollment server](windows/create-cname-autodiscovery)

## Configure enrollment settings

### How-To Guide

- [Add corporate identifiers to Intune](add-corporate-identifiers)
- [Set up enrollment time grouping](setup-time-grouping)
- [Require multifactor authentication for device enrollment](configure-multifactor-authentication)
- [Create device platform restrictions](create-platform-restrictions)
- [Set terms and conditions](create-terms-and-conditions)
