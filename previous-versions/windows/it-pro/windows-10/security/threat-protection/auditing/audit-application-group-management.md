---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-application-group-management
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "0/+IyWL9DqiDyJsvW7Bb47gxPs0="
last_modified: Fri, 04 Dec 2026 06:29:13 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-application-group-management
sha256: b7070997cf36aa66aca742e68d408f57dfc7da1c4199684e36a050247e3e6238
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Application Group Management - Windows 10

Audit Application Group Management generates events for actions related to [application groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc771579%28v=ws.11%29), such as group creation, modification, addition or removal of group member and some other actions.

[Application groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc771579%28v=ws.11%29) are used by [Authorization Manager](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc726036%28v=ws.11%29).

Audit Application Group Management subcategory is out of scope of this document, because [Authorization Manager](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc726036%28v=ws.11%29) is very rarely in use and it is deprecated starting from Windows Server 2012.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | - | - | - | - | This subcategory is outside the scope of this document. |
| Member Server | - | - | - | - | This subcategory is outside the scope of this document. |
| Workstation | - | - | - | - | This subcategory is outside the scope of this document. |

- 4783(S): A basic application group was created.
- 4784(S): A basic application group was changed.
- 4785(S): A member was added to a basic application group.
- 4786(S): A member was removed from a basic application group.
- 4787(S): A non-member was added to a basic application group.
- 4788(S): A non-member was removed from a basic application group.
- 4789(S): A basic application group was deleted.
- 4790(S): An LDAP query group was created.
- 4791(S): An LDAP query group was changed.
- 4792(S): An LDAP query group was deleted.
