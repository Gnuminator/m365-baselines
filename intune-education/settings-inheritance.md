---
source: https://learn.microsoft.com/intune-education/settings-inheritance
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "5XZ6e0FiNWnazLgOOhP1VqHw34U="
last_modified: Sat, 05 Dec 2026 20:45:13 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/settings-inheritance
sha256: 21bd25e8b935331f709399209110431098e78c210f5b39a6ad2fd118a0887358
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Settings inheritance in Intune for Education - Intune for Education

**Applies to**:

- iOS
- Windows

Groups in Intune for Education are organized as hierarchies, with parent groups above and subgroups below. When you assign settings to a parent group, those settings automatically apply to all its subgroups. This process is called *settings inheritance*. It makes it easier to apply consistent policies across large numbers of users and devices.

Important

On October 14, 2025, Windows 10 reached end of support and no longer receives quality and feature updates. Windows 10 is an allowed version in Intune. Devices running this version can still enroll in Intune and use eligible features, but functionality isn't guaranteed and can vary.

![A tree of groups and subgroups.](media/groups-002-inheritance.png)

## Configure subgroups individually

To override inherited settings, go directly to the subgroup and configure it individually by removing or adding settings. For steps, see [Configure settings in Groups](about-group-settings-edu#configure-settings-in-groups). When you're done, save your changes.

## Settings in conflict

If you apply conflicting settings to the same group, Intune analyzes each setting individually and resolves the conflict where possible. When Intune can't resolve the conflict automatically, it flags the affected settings and you should review the [settings conflict report](what-are-reports).

### Example of inheritance conflict

As an example, consider the subgroup, *12th Grade AP Computer Science*. The subgroup falls under the parent group, *12th Grade*. You assign a strict security scanning requirement to all files and apps downloaded to devices in the *12th Grade* group.

However, you know that for an upcoming assignment, *12th Grade AP Computer Science* must download JavaScript files that don't need to be scanned. If you don't override settings inheritance, the more restrictive *12th Grade* setting applies to the users in *12th Grade AP Computer Science*.
