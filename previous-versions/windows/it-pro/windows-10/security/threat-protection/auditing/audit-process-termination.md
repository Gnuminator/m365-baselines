---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-process-termination
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "lJX+AWG34KyRs+xQ0fzteDuX4lQ="
last_modified: Fri, 04 Dec 2026 11:22:07 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-process-termination
sha256: ef703a1f1081c6ffa39adc116815d0ee42935d171f6f53ba92e67524a12ae818
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Process Termination - Windows 10

Audit Process Termination determines whether the operating system generates audit events when process has exited.

Success audits record successful attempts and Failure audits record unsuccessful attempts.

This policy setting can help you track user activity and understand how the computer is used.

**Event volume**: Low to Medium, depending on system usage.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | No | No | IF | No | IF - This subcategory typically is not as important as [Audit Process Creation](audit-process-creation) subcategory. Using this subcategory you can, for example get information about for how long process was run in correlation with [4688](event-4688) event. If you have a list of critical processes that run on some computers, you can enable this subcategory to monitor for termination of these critical processes. This subcategory doesn’t have Failure events, so there is no recommendation to enable Failure auditing for this subcategory. |
| Member Server | No | No | IF | No | IF - This subcategory typically is not as important as [Audit Process Creation](audit-process-creation) subcategory. Using this subcategory you can, for example get information about for how long process was run in correlation with [4688](event-4688) event. If you have a list of critical processes that run on some computers, you can enable this subcategory to monitor for termination of these critical processes. This subcategory doesn’t have Failure events, so there is no recommendation to enable Failure auditing for this subcategory. |
| Workstation | No | No | IF | No | IF - This subcategory typically is not as important as [Audit Process Creation](audit-process-creation) subcategory. Using this subcategory you can, for example get information about for how long process was run in correlation with [4688](event-4688) event. If you have a list of critical processes that run on some computers, you can enable this subcategory to monitor for termination of these critical processes. This subcategory doesn’t have Failure events, so there is no recommendation to enable Failure auditing for this subcategory. |

**Events List:**

- [4689](event-4689)(S): A process has exited.
