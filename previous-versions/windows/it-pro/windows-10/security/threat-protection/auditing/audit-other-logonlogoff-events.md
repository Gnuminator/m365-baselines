---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-other-logonlogoff-events
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "tYLpRrqWuoyZliDB2q/w8NbcfUw="
last_modified: Fri, 04 Dec 2026 03:49:16 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-other-logonlogoff-events
sha256: 2fd426067d3bf1b1ffd4b74b2ae153e639fbcc7d9a6c5652720656df784c0b12
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Other Logon/Logoff Events - Windows 10

Audit Other Logon/Logoff Events determines whether Windows generates audit events for other logon or logoff events.

These other logon or logoff events include:

- A Remote Desktop session connects or disconnects.
- A workstation is locked or unlocked.
- A screen saver is invoked or dismissed.
- A replay attack is detected. This event indicates that a Kerberos request was received twice with identical information. This condition could also be caused by network misconfiguration.
- A user is granted access to a wireless network. It can be either a user account or the computer account.
- A user is granted access to a wired 802.1x network. It can be either a user account or the computer account.

Logon events are essential to understanding user activity and detecting potential attacks.

**Event volume**: Low.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | Yes | Yes | Yes | Yes | We recommend Success auditing, to track possible Kerberos replay attacks, terminal session connect and disconnect actions, network authentication events, and some other events. Volume of these events is typically very low. Failure events will show you when requested credentials [CredSSP](/en-us/openspecs/windows_protocols/ms-cssp/85f57821-40bb-46aa-bfcb-ba9590b8fc30) delegation was disallowed by policy. The volume of these events is very low—typically you will not get any of these events. |
| Member Server | Yes | Yes | Yes | Yes | We recommend Success auditing, to track possible terminal session connect and disconnect actions, network authentication events, and some other events. Volume of these events is typically very low. Failure events will show you when requested credentials [CredSSP](/en-us/openspecs/windows_protocols/ms-cssp/85f57821-40bb-46aa-bfcb-ba9590b8fc30) delegation was disallowed by policy. The volume of these events is very low—typically you will not get any of these events. |
| Workstation | Yes | Yes | Yes | Yes | We recommend Success auditing, to track possible terminal session connect and disconnect actions, network authentication events, and some other events. Volume of these events is typically very low. Failure events will show you when requested credentials [CredSSP](/en-us/openspecs/windows_protocols/ms-cssp/85f57821-40bb-46aa-bfcb-ba9590b8fc30) delegation was disallowed by policy. The volume of these events is very low—typically you will not get any of these events. |

**Events List:**

- [4649](event-4649)(S): A replay attack was detected.
- [4778](event-4778)(S): A session was reconnected to a Window Station.
- [4779](event-4779)(S): A session was disconnected from a Window Station.
- [4800](event-4800)(S): The workstation was locked.
- [4801](event-4801)(S): The workstation was unlocked.
- [4802](event-4802)(S): The screen saver was invoked.
- [4803](event-4803)(S): The screen saver was dismissed.
- [5378](event-5378)(F): The requested credentials delegation was disallowed by policy.
- [5632](event-5632)(S): A request was made to authenticate to a wireless network.
- [5633](event-5633)(S): A request was made to authenticate to a wired network.
