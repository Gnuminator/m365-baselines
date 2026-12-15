---
source: https://learn.microsoft.com/windows-365/link/update-behavior-control
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "owVy51L33nW8TfJDPt+z8oxrMos="
last_modified: Sat, 05 Dec 2026 08:16:36 GMT
learn_updated_at: 2026-10-16T02:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/update-behavior-control
sha256: 36069c0cbc1c947ca2e4a96224fd88013c523eb48db52ffc6a30c331da2ecf3b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows 365 Link update behavior and control

Windows 365 Link devices update automatically using the same Windows Update Services used by Windows 11. The Windows 365 Link device checks for updates periodically.

## Update behavior

When an update is available and detected by a device that is powered on, the device:

1. Silently downloads the update.
2. Installs the update during the next reboot or at 3 AM when the device isn't in use.

Driver and firmware updates occur separately from OS updates, and are also applied during a reboot.

If the device receives driver/firmware updates and OS updates at the same time, both updates occur over one reboot.

## Check for updates

You can check for updates manually from the device information pane in the [quick settings menu](quick-settings).

## Pause updates

You can pause updates using the:

[Policy configuration service provider (CSP)](/en-us/windows/client-management/mdm/policy-configuration-service-provider) &gt; [Update area](/en-us/windows/client-management/mdm/policy-csp-update) &gt; [AllowAutoUpdate node](/en-us/windows/client-management/mdm/policy-csp-update#allowautoupdate).

Allowed values for Windows 365 Link devices include:

| Value | Description |
| --- | --- |
| 0 – 3 | Unavailable. Don't use. |
| 4 | Turn on automatic updates. |
| 5 | Turn off automatic updates. |

For more information about these values, see [AllowAutoUpdate node](/en-us/windows/client-management/mdm/policy-csp-update#allowautoupdate).
