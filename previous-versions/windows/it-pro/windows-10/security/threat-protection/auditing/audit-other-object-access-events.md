---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-other-object-access-events
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "thOC2uEfLMtonlGnFmBAP657nBs="
last_modified: Fri, 04 Dec 2026 03:37:55 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-other-object-access-events
sha256: 4fc391ca4fdb93e06f9fe9ffb9355342c36b2263d5751c4c49adaddeca92619f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Other Object Access Events - Windows 10

Audit Other Object Access Events allows you to monitor operations with scheduled tasks, COM+ objects and indirect object access requests.

**Event volume**: Low.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | Yes | Yes | Yes | Yes | We recommend Success auditing first of all because of scheduled tasks events. We recommend Failure auditing to get events about possible ICMP DoS attack. |
| Member Server | Yes | Yes | Yes | Yes | We recommend Success auditing first of all because of scheduled tasks events. We recommend Failure auditing to get events about possible ICMP DoS attack. |
| Workstation | Yes | Yes | Yes | Yes | We recommend Success auditing first of all because of scheduled tasks events. We recommend Failure auditing to get events about possible ICMP DoS attack. |

**Events List:**

- [4671](event-4671)(-): An application attempted to access a blocked ordinal through the TBS.
- [4691](event-4691)(S): Indirect access to an object was requested.
- [5148](event-5148)(F): The Windows Filtering Platform has detected a DoS attack and entered a defensive mode; packets associated with this attack will be discarded.
- [5149](event-5149)(F): The DoS attack has subsided and normal processing is being resumed.
- [4698](event-4698)(S): A scheduled task was created.
- [4699](event-4699)(S): A scheduled task was deleted.
- [4700](event-4700)(S): A scheduled task was enabled.
- [4701](event-4701)(S): A scheduled task was disabled.
- [4702](event-4702)(S): A scheduled task was updated.
- [5888](event-5888)(S): An object in the COM+ Catalog was modified.
- [5889](event-5889)(S): An object was deleted from the COM+ Catalog.
- [5890](event-5890)(S): An object was added to the COM+ Catalog.
