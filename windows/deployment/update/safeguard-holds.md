---
source: https://learn.microsoft.com/windows/deployment/update/safeguard-holds
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "X4NRK/bMK2PItSwnNKp8zdwOxnI="
last_modified: Fri, 04 Dec 2026 09:04:40 GMT
learn_updated_at: 2025-10-02T15:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/update/safeguard-holds
sha256: 3bc9edc7eea001d15d9b235056853229c04e4edb4581bfb40de7d2487e9f7488
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Safeguard holds for Windows

Microsoft uses quality and compatibility data to identify issues that might cause a Windows client feature update to fail or roll back. When we find such an issue, we might apply safeguard holds to the updating service to prevent affected devices from installing the update in order to safeguard them from these experiences. We also use safeguard holds when a customer, a partner, or Microsoft internal validation finds an issue that would cause severe effect (for example, rollback of the update, data loss, loss of connectivity, or loss of key functionality) and when a workaround isn't immediately available.

Safeguard holds prevent a device with a known issue from being offered a new operating system version. We renew the offering once a fix is found and verified. We use holds to ensure customers have a successful experience as their device moves to a new version of Windows client.

The safeguard holds lifespan varies depending on the time required to investigate and fix an issue. During this time, Microsoft works diligently to procure, develop, and validate a fix and then offer it to affected devices. We monitor quality and compatibility data to confirm that a fix is complete before releasing the safeguard hold. Once we release the safeguard hold, Windows Update resumes offering new operating system versions to devices.

Safeguard holds only affect devices that use the Windows Update service for updates. We encourage IT admins who manage updates to devices through other channels (such as media installations or updates coming from Windows Server Update Services) to remain aware of known issues that might also be present in their environments.

IT admins managing updates using [Windows Autopatch](/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-overview) also benefit from safeguard holds on devices that are likely to be affected by an issue. To learn more, see [Safeguard holds against likely and known issues](/en-us/windows/deployment/update/deployment-service-overview#safeguard-holds-against-likely-and-known-issues).

## Am I affected by a safeguard hold?

IT admins can use [Windows Update for Business reports](wufb-reports-overview) to monitor various update health metrics for devices in their organization. The reports provide a list of [active safeguard holds](wufb-reports-workbook#bkmk_update-group-feature) to provide you with insight into the safeguard holds that are preventing devices from updating or upgrading.

Windows Update for Business reports identifies safeguard holds by their 8-digit identifiers. For safeguard holds associated with publicly discussed known issues, you can find more details about the issue on the [Windows release health](/en-us/windows/release-health/) dashboard by searching for the safeguard hold ID on the **Known issues** page for the relevant release.

On devices that use Windows Update (but not Windows Update client policies), the **Windows Update** page in the Settings app displays a message stating that an update is on its way, but not ready for the device. Instead of the option to download and install the update, users see a message.

![Feature update message reading &quot;The Windows 10 May 2020 Update is on its way. Once it's ready for your device, you'll see the update available on this page.](images/safeguard-hold-notification.png)

This message means that the device is protected by one or more safeguard holds. When the issue is resolved and the update is safe to install, we release the safeguard hold so the update can resume safely.

## What can I do?

We recommend that you don't attempt to manually update until issues have been resolved and holds released.

Caution

Opting out of a safeguard hold can put devices at risk from known performance issues. We strongly recommend that you complete robust testing to ensure the impact is acceptable before opting out.

With that in mind, IT admins who stay informed with [Windows Update for Business reports](wufb-reports-overview) and the [Windows release health](/en-us/windows/release-health/) dashboard can choose to temporarily [opt-out of the protection of all safeguard holds](safeguard-opt-out) and allow an update to proceed. We recommend opting out only in an IT environment and for validation purposes. If you do opt out of a hold, this condition is temporary. Once an update is complete, the protection of safeguard holds is reinstated automatically.

## Troubleshoot a safeguard hold manually

The gated status (GStatus) registry value indicates if a safeguard hold is in effect or not.

The GStatus value can be found in the following registry key: `HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Appraiser\GWX`

- **GStatus** = `2`: A safeguard hold isn't in effect
- **GStatus** = `0`: A safeguard hold is in effect

If a safeguard hold is in effect (**GStatus** = `0`), you can also determine the safeguard ID so you can get additional information about the hold. Use the following registry key, changing the corresponding OS version to match the version of Windows the device uses:

`HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\TargetVersionUpgradeExperienceIndicators\GE24H2`

| Value name | Value | Description |
| --- | --- | --- |
| GStatus | 0 | A safeguard hold is in effect |
| GatedBlockId | 52796844 | The safeguard ID |
| GatedBlockReason | Other | The reason for the safeguard hold |

Once you have the safeguard ID, you can find more information about it using the [Windows release health dashboard](/en-us/windows/release-health/). For example, safeguard ID `52796844` is in the [Resolved issues for Windows 11, version 24H2 article](/en-us/windows/release-health/resolved-issues-windows-11-24h2) and was applied for a fingerprint sensor issue. For more information about finding the safeguard ID, see the [Access safeguard hold details with Update Compliance](https://techcommunity.microsoft.com/blog/windows-itpro-blog/access-safeguard-hold-details-with-update-compliance/1809652) blog post.

In some instances, an outdated safeguard hold might still be in effect on the device. The example safeguard ID, `52796844`, would be outdated since the issue is resolved. An outdated hold can happen if the mechanism to update this information on the Windows device isn't working correctly. An outdated hold is most commonly caused by SSL inspection being enabled for one or more of the following endpoints:

| Area | Description | Protocol | Destination |
| --- | --- | --- | --- |
| Windows Update | The following endpoint is used for compatibility database updates for Windows. | HTTPS | adl.windows.com |
| Windows Update | The following endpoint is used for compatibility database updates for Windows. | HTTPS | adl.windows.com |
| Settings | The following endpoint is used as a way for apps to dynamically update their configuration. Apps such as System Initiated User Feedback and the Xbox app use it. If you turn off traffic for this endpoint, an app that uses this endpoint might stop working. | TLSv1.2/HTTPS/HTTP | settings-win.data.microsoft.com |
| Settings | The following endpoint is used as a way for apps to dynamically update their configuration. Apps such as System Initiated User Feedback and the Xbox app use this endpoint. If you turn off traffic for this endpoint, an app that uses this endpoint might stop working. | HTTPS | settings.data.microsoft.com |

For more information, see [Manage connection endpoints for Windows 11 Enterprise](/en-us/windows/privacy/manage-windows-11-endpoints).
