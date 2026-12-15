---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-update-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zmB+qeLzYfrGIyRxuU0jTDjIT5g="
last_modified: Sat, 05 Dec 2026 09:00:38 GMT
learn_updated_at: 2026-10-16T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-update-policies
sha256: 3047063bedab44e8724b2d61328140b6e6e6948468c6a81199c7661aef4fa83f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows quality update policies

## Conflicting and unsupported policies

Deploying any of the following policies to a Windows Autopatch device makes that device ineligible for management since the device prevents us from delivering the service as designed.

### Update policies

Window Autopatch deploys mobile device management (MDM) policies to configure devices and requires a specific configuration. If any policies from the [Update Policy CSP](/en-us/windows/client-management/mdm/policy-csp-update) are deployed to devices that aren't on the permitted list, those devices are excluded from management.

| Allowed policy | Policy CSP | Description |
| --- | --- | --- |
| [Active hours start](/en-us/windows/client-management/mdm/policy-csp-update#update-activehoursstart) | Update/ActiveHoursStart | This policy controls the end of the protected window where devices don't restart.<br>Supported values are from zero through to 23, where zero is 12∶00AM, representing the hours of the day in local time on that device. This value can be no more than 12 hours after the time set in active hours start. |
| [Active hours end](/en-us/windows/client-management/mdm/policy-csp-update#update-activehoursend) | Update/ActiveHoursEnd | This policy controls the end of the protected window where devices don't restart.<br>Supported values are from zero through to 23, where zero is 12∶00AM, representing the hours of the day in local time on that device. This value can be no more than 12 hours after the time set in active hours start. |
| [Active hours max range](/en-us/windows/client-management/mdm/policy-csp-update#update-activehoursmaxrange) | Update/ActiveHoursMaxRange | Allows the IT admin to specify the max active hours range.<br>This value sets the maximum number of active hours from the start time. Supported values are from eight through to 18. |

### Group policy and other policy managers

Group policy and other policy managers can take precedence over mobile device management (MDM) policies. For Windows quality updates, if any policies or configurations are detected which modify the following hives in the registry, the device could become ineligible for management:

- `HKLM\SOFTWARE\Microsoft\WindowsUpdate\UpdatePolicy\PolicyState`
- `HKLM\SOFTWARE\Policies\Microsoft\Windows\WindowsUpdate`

To manage potential conflicts and ensure MDM policies maintain their precedence, we recommend configuring IgnoreWindowsUpdateGroupPolicies so that Group Policy settings are ignored and only MDM policy values are applied. We do not recommend using MDMWinsOverGP to control policy conflicts as this may not produce reliable update policy precedence. See [Update Policy CSP](/en-us/windows/client-management/mdm/policy-csp-update#ignorewindowsupdategrouppolicies) to learn more about IgnoreWindowsUpdateGroupPolicies.
