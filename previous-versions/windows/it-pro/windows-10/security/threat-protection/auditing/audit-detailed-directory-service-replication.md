---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-detailed-directory-service-replication
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "2kKkIn8cQiETpoZn86pdhUy+9I8="
last_modified: Fri, 04 Dec 2026 06:40:21 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-detailed-directory-service-replication
sha256: 62245084edd022371c8aa6232bd7d2bfb254f930667a48e74507fb63019809c4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Detailed Directory Service Replication - Windows 10

Audit Detailed Directory Service Replication determines whether the operating system generates audit events that contain detailed tracking information about data that is replicated between domain controllers.

This audit subcategory can be useful to diagnose replication issues.

**Event volume**: These events can create a very high volume of event data on domain controllers.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | No | No | IF | IF | IF - Events in this subcategory typically have an informational purpose and it is difficult to detect any malicious activity using these events. It’s mainly used for Active Directory replication troubleshooting. |
| Member Server | No | No | No | No | This subcategory makes sense only on domain controllers. |
| Workstation | No | No | No | No | This subcategory makes sense only on domain controllers. |

**Events List:**

- [4928](event-4928)(S, F): An Active Directory replica source naming context was established.
- [4929](event-4929)(S, F): An Active Directory replica source naming context was removed.
- [4930](event-4930)(S, F): An Active Directory replica source naming context was modified.
- [4931](event-4931)(S, F): An Active Directory replica destination naming context was modified.
- [4934](event-4934)(S): Attributes of an Active Directory object were replicated.
- [4935](event-4935)(F): Replication failure begins.
- [4936](event-4936)(S): Replication failure ends.
- [4937](event-4937)(S): A lingering object was removed from a replica.
