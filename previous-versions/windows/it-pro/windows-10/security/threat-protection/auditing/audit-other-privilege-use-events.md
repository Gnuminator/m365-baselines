---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-other-privilege-use-events
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "tAlxQiAjsaQPOXNYMMtRPI7AvXY="
last_modified: Sun, 06 Dec 2026 06:36:48 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-other-privilege-use-events
sha256: cc6801173e595dbc474f4e7f364eb659c55c487127f0645b629166523c62b091
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Other Privilege Use Events - Windows 10

This auditing subcategory should not have any events in it, but for some reason Success auditing will enable the generation of event [4985(S): The state of a transaction has changed](/en-us/windows/security/threat-protection/auditing/event-4985).

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | No | No | No | No | This auditing subcategory doesn’t have any informative events inside. |
| Member Server | No | No | No | No | This auditing subcategory doesn’t have any informative events inside. |
| Workstation | No | No | No | No | This auditing subcategory doesn’t have any informative events inside. |

**Events List:**

- [4985](event-4985)(S): The state of a transaction has changed.
