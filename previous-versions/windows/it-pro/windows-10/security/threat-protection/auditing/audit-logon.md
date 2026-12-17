---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-logon
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "ebTmHmJ8fZpoPoeBXcaXan8s1SU="
last_modified: Fri, 04 Dec 2026 02:43:01 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-logon
sha256: b38090168aaf3f5bcfd8a6c383684dca0a9e7e4c6dab4c802195631d3b0ef003
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Logon - Windows 10

Audit Logon determines whether the operating system generates audit events when a user attempts to log on to a computer.

These events are related to the creation of logon sessions and occur on the computer that was accessed. For an interactive logon, events are generated on the computer that was logged on to. For a network logon, such as accessing a share, events are generated on the computer that hosts the resource that was accessed.

The following events are recorded:

- Logon success and failure.
- Logon attempts by using explicit credentials. This event is generated when a process attempts to log on an account by explicitly specifying that account's credentials. This most commonly occurs in batch configurations such as scheduled tasks, or when using the **RunAs** command.
- Security identifiers (SIDs) are filtered.

Logon events are essential to tracking user activity and detecting potential attacks.

**Event volume**:

- Low on a client computer.
- Medium on a domain controllers or network servers.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | Yes | Yes | Yes | Yes | Audit Logon events, for example, will give you information about which account, when, using which Logon Type, from which machine logged on to this machine. Failure events will show you failed logon attempts and the reason why these attempts failed. |
| Member Server | Yes | Yes | Yes | Yes | Audit Logon events, for example, will give you information about which account, when, using which Logon Type, from which machine logged on to this machine. Failure events will show you failed logon attempts and the reason why these attempts failed. |
| Workstation | Yes | Yes | Yes | Yes | Audit Logon events, for example, will give you information about which account, when, using which Logon Type, from which machine logged on to this machine. Failure events will show you failed logon attempts and the reason why these attempts failed. |

**Events List:**

- [4624](event-4624)(S): An account was successfully logged on.
- [4625](event-4625)(F): An account failed to log on.
- [4648](event-4648)(S): A logon was attempted using explicit credentials.
- [4675](event-4675)(S): SIDs were filtered.
