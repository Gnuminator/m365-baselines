---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/manage/windows-autopatch-groups-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "6zEOFMIkR3oXPS3FjtEVZo/qKuU="
last_modified: Sat, 05 Dec 2026 08:15:37 GMT
learn_updated_at: 2026-10-28T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-groups-policies
sha256: 8d614806c2ca520cb96eb54ff9b36f415eb387a765d13bd2d8e1f65ff0c2c136
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Autopatch group policies

The following Windows Autopatch group policies are created only when you create a Windows Autopatch group.

## Update rings policy for Windows 10 and later

Windows Autopatch groups create one Windows Update Ring policy for each deployment ring you specify. These rings configure important update settings like automatic update behavior, deferrals, deadlines, and grace periods. See the following recommended policy values for an update rollout that limits device exposure to security vulnerabilities. This configuration balances a quick rollout speed with the need to validate update success and manage user experience.

### Quality update recommended rollout

For quality updates, set up your deferral, deadline, and grace period to align with the following recommendations.

- Quality update deferral of less than three days
- Quality update deadline of 0 or 1 day
- Grace period of 1 or 2 days

This configuration presents the following update ring rollout.

| Name | Deferral (days) | Deadline (days) | Grace period (days) | Auto restart before deadline |
| --- | --- | --- | --- | --- |
| Test | 0 | 0 | 0 | Yes |
| Ring 1 | 1 | 0 | 1 | Yes |
| Last | 2 | 1 | 2 | Yes |

The Autopatch risk assessment reports identify quality update rollouts that are within three days of update availability as 'Current.' Rings are 'Exposed' when their release falls within three and seven days and 'Critical' when their release falls over seven days.

### Feature update recommended rollout

| Name | Deferral (days) | Uninstall window (days) | Deadline (days) | Grace period (days) | Auto restart before deadline |
| --- | --- | --- | --- | --- | --- |
| Test | 0 | 30 | 5 | 0 | Yes |
| Ring 1 | 0 | 30 | 5 | 2 | Yes |
| Last | 0 | 30 | 5 | 2 | Yes |

## Feature update policy for Windows 10 and later

If you [select feature updates as a content type for a Windows Autopatch group](windows-autopatch-manage-autopatch-groups#create-an-autopatch-group), Windows Autopatch creates a feature update policy with the Microsoft Entra groups for each update ring assigned to it. This policy does the following:

- Helps ensure that existing devices on the target version don't update beyond that version.
- If you add new devices to the Windows Autopatch group that are below your target version, the policy updates the devices to the target version.

To achieve this outcome, the feature update policy is configured for immediate start as required.

The Autopatch risk assessment reports identify feature update configurations as 'Current' when the update version has at least three months of support remaining, 'Exposed' when the update version reaches end of support within three months, and 'Critical' when the update version is out of support and not enrolled in Extended Security Updates (ESU).

Important

To safely deploy a new feature update, Windows Autopatch recommends using a custom Windows feature update release. The custom release allows you to choose how and when different deployment rings receive the update. Windows Autopatch doesn't recommend updating the minimum version within a Windows Autopatch group until your rollout is complete. Doing so starts a rollout immediately for all members of that group.

Once you create a custom Windows feature update release, the Windows Autopatch group's deployment rings are unassigned from that group’s feature update policy.
