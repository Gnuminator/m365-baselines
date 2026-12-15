---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-assignedaccess
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zQUdnAwKcu27Qa0uUToQKBPVr5o="
last_modified: Fri, 04 Dec 2026 09:40:55 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-assignedaccess
sha256: 9d3668c991a72d54de119d0cf3b0142b1ee3f1358b38148a15210fc32e29578b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# AssignedAccess

Use this setting to configure single use (kiosk) devices.

## Applies to

| Setting | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| AssignedAccessSettings | ✅ |  | ✅ |  |
| MultiAppAssignedAccessSettings | ✅ |  | ✅ |  |

## AssignedAccessSettings

Enter the account and the application you want to use for Assigned access, using [the AUMID](../find-the-application-user-model-id-of-an-installed-app). When that user account signs in on the device, only the specified app will run.

**Example**:

`{"Account":"domain\user", "AUMID":"Microsoft.WindowsCalculator_8wekyb3d8bbwe!App"}`

## MultiAppAssignedAccessSettings

Note

MultiAppAssignedAccessSettings is supported on Windows 10, version 1709 only.

Use this setting to configure a kiosk device that runs more than one app.

1. Create an assigned access configuration XML file for multiple apps [(desktop](../lock-down-windows-10-to-specific-apps) or [HoloLens)](/en-us/hololens/hololens-provisioning).
2. In Windows Configuration Designer, select **MultiAppAssignedAccessSettings**.
3. Browse to and select the assigned access configuration XML file.
