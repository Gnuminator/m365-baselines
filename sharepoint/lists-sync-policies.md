---
source: https://learn.microsoft.com/sharepoint/lists-sync-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9SvC8YPymoWGo03fiFdvJzkDG4M="
last_modified: Fri, 04 Dec 2026 03:52:05 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/lists-sync-policies
sha256: 62c5672f8436e94076f64e1e0c7552a138e728a76e579221cd1dca916e81b21a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Lists sync policies - SharePoint in Microsoft 365

This article describes the Group Policy objects (GPOs) for Microsoft Lists (and SharePoint lists) that administrators can configure by using Group Policy. Use the registry key information to confirm that a setting is enabled. Lists sync policies are listed under OneDrive because Lists sync gets packaged, installed, and updated through the OneDrive sync app's existing update mechanism. For information about controlling OneDrive sync settings by Group Policy, see [OneDrive policies](/en-us/onedrive/use-group-policy).

Note

To preserve Lists performance acceleration when the Chromium-based browser restrictions on local network access take effect, deploy the browser policy `LocalNetworkAccessAllowedForUrls` now. Add your tenant’s SharePoint Online and OneDrive endpoints (for example:

- `https://YOURTENANT-my.sharepoint.com`
- `https://YOURTENANT.sharepoint.com` Policy reference (Edge): [https://learn.microsoft.com/deployedge/microsoft-edge-browser-policies/localnetworkaccessallowedforurls](/en-us/deployedge/microsoft-edge-browser-policies/localnetworkaccessallowedforurls) Policy reference (Chrome): https://chromeenterprise.google/policies/#LocalNetworkAccessAllowedForUrls

## List of policies by string ID

- (DisableListSync) [Prevent Lists sync from running on this device](lists-sync-policies#prevent-lists-sync-from-running-on-this-device)
- (BlockExternalListSync) [Prevent users from syncing lists shared from other organizations](lists-sync-policies#prevent-users-from-syncing-lists-shared-from-other-organizations)
- (DisableNucleusSilentConfig) Prevent users from getting silently signed in to offline experiences on the web

### Prevent Lists sync from running on this device

By default, Lists sync is turned on for users of Microsoft Lists, which allows users to access and edit their lists even when offline. If you enable this policy, Lists sync will be blocked from running on the device.

Prevent Lists sync from running on the device:

`[HKLM\SOFTWARE\Policies\Microsoft\OneDrive] "DisableNucleusSync" = "dword:1"`

Re-enable Lists sync on the device:

`[HKLM\SOFTWARE\Policies\Microsoft\OneDrive] "DisableNucleusSync" = "dword:0"`

Note

This policy's registry value name `DisableNucleusSync` differs from the policy name `DisableListSync`. When verifying this policy is applied, look for `DisableNucleusSync` in the registry.

### Prevent users from syncing lists shared from other organizations

Enabling this setting prevents users at your organization from syncing lists that are shared from other organizations. After the setting is enabled (by entering value **1**) on a computer, lists shared from other organizations won't sync. Disable the setting (by entering value **0**) to allow your users to sync external lists.

Prevent external List sync with:

`[HKLM\SOFTWARE\Policies\Microsoft\OneDrive] "BlockExternalListSync" = "dword:1"`

Restore external List sync with:

`[HKLM\SOFTWARE\Policies\Microsoft\OneDrive] "BlockExternalListSync" = "dword:0"`

### Prevent users from getting silently signed in to offline experiences on the web

Offline experiences in Microsoft Lists and OneDrive on the web are set up to automatically sign in users with their Microsoft Entra account credentials. If you enable this setting, people who used offline experiences in Microsoft Lists and OneDrive on the web previously and who are signed in on a Microsoft Entra-joined PC will no longer be able to set up offline experiences without entering their account credentials.

Important

If the M365 browser extension isn't installed on users' Chromium-based browsers (Microsoft Edge, Google Chrome, and so on), we recommend leaving silent account configuration enabled to ensure the seamless operation of List sync.

Enabling this policy sets the following registry key value to 1:

`[HKLM\SOFTWARE\Policies\Microsoft\OneDrive] "DisableNucleusSilentConfig" = "dword:00000001"`

For more information about this feature, including troubleshooting steps, see [Silently configure user accounts](/en-us/onedrive/use-silent-account-configuration).

## Control Lists sync on unmanaged devices and based on location

You can use the following settings to control access to Lists sync from unmanaged devices and configure network location-based access to List sync.

[Control access from unmanaged devices](control-access-from-unmanaged-devices)

[Control access to SharePoint and OneDrive based on network location](control-access-based-on-network-location)
