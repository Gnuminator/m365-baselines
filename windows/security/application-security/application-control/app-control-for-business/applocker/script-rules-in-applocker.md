---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/script-rules-in-applocker
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/1gk8kfcWTXpIK+XF1/btbVHglY="
last_modified: Fri, 04 Dec 2026 03:29:20 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/script-rules-in-applocker
sha256: a2096bf08d7f74aad37ea7f80083f463a87f3418618e856febc9efd6219a5a67
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Script rules in AppLocker

This article describes the file formats and available default rules for the script rule collection.

AppLocker defines script rules to include only the following file formats:

- `.ps1`
- `.bat`
- `.cmd`
- `.vbs`
- `.js`

The following table lists the default rules that are available for the script rule collection.

| Purpose | Name | User | Rule condition type |
| --- | --- | --- | --- |
| Allows members of the local Administrators group to run all scripts | (Default Rule) All scripts | BUILTIN\Administrators | Path: `*\` |
| Allow all users to run scripts in the Windows folder | (Default Rule) All scripts located in the Windows folder | Everyone | Path: `%windir%\*` |
| Allow all users to run scripts in the Program Files folder | (Default Rule) All scripts located in the Program Files folder | Everyone | Path: `%programfiles%\*` |

Note

When a script runs that isn't allowed by policy, AppLocker raises an event indicating that the script was "blocked". However, the actual script enforcement behavior is handled by the script host. In the case of PowerShell, "blocked" scripts will still run, but only in [Constrained Language Mode](/en-us/powershell/module/microsoft.powershell.core/about/about_language_modes). Authorized scripts run in Full Language Mode.
