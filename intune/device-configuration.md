---
source: https://learn.microsoft.com/intune/device-configuration
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "E4LNWyurZ7iZ33WhiQiwXChWZ2U="
last_modified: Fri, 04 Dec 2026 08:28:56 GMT
learn_updated_at: 2026-11-12T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-configuration/
sha256: c40eb44c83661369c7ef626c55b023ae0f52e77159e39d8a7d455b1fd87a5df4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Device configuration

Configure device settings and features in Microsoft Intune. Use the settings catalog, templates, single sign-on, endpoint security profiles, and certificates to manage your device fleet.

## Get started with device configuration

### Overview

- [Device features and settings](overview)

### Concept

- [Settings insights for configuration policies](settings-insight)

### How-To Guide

- [Create a device configuration profile](create-device-profile)
- [Assign a device configuration profile](assign-device-profile)
- [Collect device hardware info with the properties catalog](collect-device-properties)
- [Monitor device configuration policies](monitor-device-profile)
- [Troubleshoot device configuration profiles](troubleshoot-device-profiles)

## Use the settings catalog

### Overview

- [Settings catalog overview](settings-catalog/)

### How-To Guide

- [Common tasks and features in the settings catalog](settings-catalog/common-tasks)
- [Deploy Microsoft Edge policy with the settings catalog](settings-catalog/configure-edge)
- [Import custom ADMX and ADML templates](settings-catalog/import-custom-admx-templates)
- [Configure Recovery Lock for macOS](settings-catalog/configure-recovery-lock-macos)
- [Configure Universal Print policy](settings-catalog/configure-universal-print)
- [Restrict USB devices](settings-catalog/restrict-usb)

## Configure devices with templates

### How-To Guide

- [Use custom device settings](templates/configure-custom-settings)
- [Use custom OMA-URI settings on Windows devices](templates/configure-custom-settings-windows)
- [Use custom settings on Apple devices](templates/configure-custom-settings-apple)
- [Create a Wi-Fi profile for devices](templates/configure-wifi)
- [Use OEMConfig on Android Enterprise devices](templates/configure-oemconfig-android)
- [Configure delivery optimization for Windows](templates/configure-delivery-optimization-windows)
- [Create iOS/iPadOS or macOS device profile](templates/configure-device-features-apple)
- [Kiosk settings for Windows and Holographic devices](templates/configure-kiosk)

## Configure single sign-on (SSO)

### Concept

- [Use the Enterprise SSO plug-in on Apple devices](enterprise-sso-plugin)

### How-To Guide

- [Configure Platform SSO for macOS](settings-catalog/configure-platform-sso-macos)
- [Platform SSO scenarios for macOS](settings-catalog/configure-platform-sso-scenarios-macos)
- [Configure the Enterprise SSO plug-in for iOS/iPadOS](settings-catalog/configure-enterprise-sso-plugin-ios)
- [Configure the Enterprise SSO plug-in for macOS using a template](templates/configure-enterprise-sso-plugin-macos)

## Endpoint security profiles

### Concept

- [Manage attack surface reduction settings](endpoint-security/attack-surface-reduction)
- [Manage account protection settings](endpoint-security/account-protection)

### How-To Guide

- [Encrypt Windows devices with BitLocker](endpoint-security/encrypt-bitlocker-windows)
- [Manage approved apps with App Control for Business](endpoint-security/manage-app-control)

### Reference

- [Manage firewall settings with endpoint security policies](endpoint-security/firewall)

## Deploy device certificates

### How-To Guide

- [Use SCEP certificate profiles](certificates/scep-profiles)
- [Use PKCS certificate profiles](certificates/pkcs-profiles)
- [Create trusted certificate profiles](certificates/trusted-root-profiles)
- [Use imported PFX certificates](certificates/imported-pfx-profiles)
- [Remove SCEP or PKCS certificates](certificates/remove-profiles)

## Settings reference

### Reference

- [Apple device restriction settings](templates/ref-device-restrictions-apple)
- [Android device restriction settings](templates/ref-device-restrictions-android-enterprise)
- [Windows device restriction settings](templates/ref-device-restrictions-windows)
- [Apple device feature settings](templates/ref-device-features-apple)
- [Apple Wi-Fi settings](templates/ref-wifi-settings-apple)
- [Kiosk settings for Windows](templates/ref-kiosk-settings-windows)
- [Edition upgrade and mode change settings for Windows](templates/ref-edition-upgrade-settings-windows)
- [Apple settings catalog reference](settings-catalog/ref-apple-settings)
