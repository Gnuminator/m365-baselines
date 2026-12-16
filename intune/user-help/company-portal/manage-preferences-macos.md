---
source: https://learn.microsoft.com/intune/user-help/company-portal/manage-preferences-macos
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "FVygq0vAsbnFCbAe+R+tHKd9ENg="
last_modified: Fri, 04 Dec 2026 21:46:10 GMT
learn_updated_at: 2026-11-12T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/company-portal/manage-preferences-macos
sha256: 02785c2718f77138ebe587aee1ef47783758119b4e00b665aec16110cd324a1c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Intune Company Portal preferences for macOS - Microsoft Intune

Select your preferences for single sign-on and in-app data collection in Company Portal. To access your preferences:

1. Open the Company Portal app.
2. Go to the menu bar and select **Company Portal** &gt; **Preferences**.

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

Select the checkbox next to **Turn on advanced logging** to turn on verbose logging, which is used for troubleshooting, for Company Portal and MSAL. Company Portal logs certificate usage and network responses when advanced logging is turned on. Advanced logging is turned off by default. Keep this setting turned off unless otherwise instructed by your organization's IT administrator.
