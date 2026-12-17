---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-directory-service-replication
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "1tLb5hNrGRGtgvkfp7DSsb4K760="
last_modified: Fri, 04 Dec 2026 06:40:22 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-directory-service-replication
sha256: efc64ab649dfc05dab34dfc771b80362ce255b612205f03e29536e3662fdaa15
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Directory Service Replication - Windows 10

Audit Directory Service Replication determines whether the operating system generates audit events when replication between two domain controllers begins and ends.

**Event volume**: Medium on domain controllers.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | No | No | IF | IF | IF - Events in this subcategory typically have an informational purpose and it is difficult to detect any malicious activity using these events. It’s mainly used for Active Directory replication troubleshooting. |
| Member Server | No | No | No | No | This subcategory makes sense only on domain controllers. |
| Workstation | No | No | No | No | This subcategory makes sense only on domain controllers. |

**Events List:**

- [4932](event-4932)(S): Synchronization of a replica of an Active Directory naming context has begun.
- [4933](event-4933)(S, F): Synchronization of a replica of an Active Directory naming context has ended.
