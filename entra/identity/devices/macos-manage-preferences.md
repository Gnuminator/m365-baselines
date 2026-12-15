---
source: https://learn.microsoft.com/entra/identity/devices/macos-manage-preferences
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "57MhcwR4BOP/U2AHXZk2cXNDlqY="
last_modified: Tue, 08 Dec 2026 11:15:45 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/devices/macos-manage-preferences
sha256: bf0e58d8a150abb67b1de58fc8318ff8fdcc9ebb5dcfcac274a2c5a476d47ad7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage preferences for Microsoft Single Sign-on for macOS - Microsoft Entra ID

Select your preferences for single sign-on and in-app data collection in Microsoft Single Sign-on for macOS. To access your preferences:

1. Open Microsoft single sign on for macOS the app.
2. Go to the menu bar and select **Advanced**.

## Single sign-on

Single sign-on (SSO) configures your work or school account so that you only have to authenticate once to access all cloud-based work apps and services. Preferences include:

- **Register device**: Register your device to enable SSO and gain access to protected resources. This setting is only available on devices enabled for platform SSO.
- **Deregister**: Remove device registration and disable SSO. To access protected resources again on this device, you must reregister. This setting is only available on devices enabled for platform SSO.
- **Remove account from this device**: Remove your work or school account and any SSO authentication tokens from the device.

To opt out of SSO on your Mac, select the checkbox next to **Don't ask me to sign in with single sign-on for this device**.

## Send usage data to Microsoft

This setting enables Microsoft to collect data about your Intune Company Portal usage. When the checkbox is selected, your in-app performance and usage data are automatically anonymized and shared with Microsoft to help improve the reliability and performance of our products. Your organization doesn't have control over the collection of this data and cannot change your preference.

To turn off data collection in Company Portal, deselect the checkbox next to **Allow Microsoft to collect usage data**.

## Advanced logging

Select the checkbox next to **Turn on advanced logging** to turn on verbose logging, which is used for troubleshooting, for Microsoft Single Sign-on for macOS and MSAL. Microsoft Single Sign-on for macOS logs certificate usage and network responses when advanced logging is turned on. Advanced logging is turned off by default. Keep this setting turned off unless otherwise instructed by your organization's IT administrator.
