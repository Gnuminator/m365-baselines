---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-rpc-events
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "zfjfykEKbWX0fd6nEPlBQGUPWtQ="
last_modified: Sat, 05 Dec 2026 12:35:56 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-rpc-events
sha256: 60c006243db62d1a3c211e0743647a1616a58abcc6c3c681e15b76f1b1f78f37
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit RPC Events - Windows 10

Audit RPC Events determines whether the operating system generates audit events when inbound remote procedure call (RPC) connections are made.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | No | No | No | No | Events in this subcategory occur rarely. |
| Member Server | No | No | No | No | Events in this subcategory occur rarely. |
| Workstation | No | No | No | No | Events in this subcategory occur rarely. |

**Events List:**

- [5712](event-5712)(S): A Remote Procedure Call (RPC) was attempted.
