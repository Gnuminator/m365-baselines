---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/user-interface/whats-new-classic-outlook-windows
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "+R8VDaufE2Mk9++evfSwGoQukws="
last_modified: Sat, 05 Dec 2026 12:24:17 GMT
learn_updated_at: 2026-11-03T06:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/user-interface/whats-new-classic-outlook-windows
sha256: 2ccbab24b51197d7d6ef9d66276b2dba1070f6b841c4cbd8a41d29d72230e0e1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What's New in classic Outlook for Windows

Classic Outlook for Windows is receiving visual updates starting in November 2026. These updates will refresh Outlook's look and make the experience more consistent across versions of Outlook, while keeping familiar ways of working. The first changes and the **What's New** experience are expected to begin appearing in Beta in early November and in Production on Current Channel in late November.

## About What's New

The **What's New** dialog briefly informs end-users about recent changes in Outlook. It is designed to be nonintrusive and will appear automatically at most once per month in Production on Current Channel. Users can dismiss the dialog at any time and reopen it later by selecting the **What's New** button on the ribbon.

## Turn off What's New

Administrators can turn off the automated dialog and hide the **What's New** button from the ribbon by configuring the following registry value:

| Setting | Value |
| --- | --- |
| Registry key | `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\16.0\Outlook` |
| Value name | `DontShowWhatsNew` |
| Value type | `REG_DWORD` |
| Value data | `1` |

This setting controls the **What's New** experience. It does not turn off visual updates.

To manage this setting centrally across your organization, download the [Administrative Template files (ADMX/ADML) for Microsoft Office](https://www.microsoft.com/en-us/download/details.aspx?id=49030) and add them to your Group Policy Central Store (or your local PolicyDefinitions folder). You can then configure the policy in the Group Policy Management Console instead of editing the registry on each device.
