---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-mpssvc-rule-level-policy-change
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "Eouz34ek9IUhAJo3JDgQPuY/qUw="
last_modified: Sat, 05 Dec 2026 13:29:19 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-mpssvc-rule-level-policy-change
sha256: 07f252e01459c088825215ecfefbde30d0f7a4bf6b8eaacc8401b57aae472229
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit MPSSVC Rule-Level Policy Change - Windows 10

Audit MPSSVC Rule-Level Policy Change determines whether the operating system generates audit events when changes are made to policy rules for the Microsoft Protection Service (MPSSVC.exe).

The Microsoft Protection Service, which is used by Windows Firewall, is an integral part of the computer’s threat protection against malware. The tracked activities include:

- Active policies when the Windows Firewall service starts.
- Changes to Windows Firewall rules.
- Changes to the Windows Firewall exception list.
- Changes to Windows Firewall settings.
- Rules ignored or not applied by the Windows Firewall service.
- Changes to Windows Firewall Group Policy settings.

Changes to firewall rules are important for understanding the security state of the computer and how well it is protected against network attacks.

**Event volume**: Medium.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | Yes | Yes | Yes | Yes | Success events shows you changes in Windows Firewall rules and settings, active configuration and rules after Windows Firewall Service startup and default configuration restore actions. Failure events may help to identify configuration problems with Windows Firewall rules or settings. |
| Member Server | Yes | Yes | Yes | Yes | Success events shows you changes in Windows Firewall rules and settings, active configuration and rules after Windows Firewall Service startup and default configuration restore actions. Failure events may help to identify configuration problems with Windows Firewall rules or settings. |
| Workstation | Yes | Yes | Yes | Yes | Success events shows you changes in Windows Firewall rules and settings, active configuration and rules after Windows Firewall Service startup and default configuration restore actions. Failure events may help to identify configuration problems with Windows Firewall rules or settings. |

**Events List:**

- [4944](event-4944)(S): The following policy was active when the Windows Firewall started.
- [4945](event-4945)(S): A rule was listed when the Windows Firewall started.
- [4946](event-4946)(S): A change has been made to Windows Firewall exception list. A rule was added.
- [4947](event-4947)(S): A change has been made to Windows Firewall exception list. A rule was modified.
- [4948](event-4948)(S): A change has been made to Windows Firewall exception list. A rule was deleted.
- [4949](event-4949)(S): Windows Firewall settings were restored to the default values.
- [4950](event-4950)(S): A Windows Firewall setting has changed.
- [4951](event-4951)(F): A rule has been ignored because its major version number was not recognized by Windows Firewall.
- [4952](event-4952)(F): Parts of a rule have been ignored because its minor version number was not recognized by Windows Firewall. The other parts of the rule will be enforced.
- [4953](event-4953)(F): A rule has been ignored by Windows Firewall because it could not parse the rule.
- [4954](event-4954)(S): Windows Firewall Group Policy settings have changed. The new settings have been applied.
- [4956](event-4956)(S): Windows Firewall has changed the active profile.
- [4957](event-4957)(F): Windows Firewall did not apply the following rule:
- [4958](event-4958)(F): Windows Firewall did not apply the following rule because the rule referred to items not configured on this computer:
