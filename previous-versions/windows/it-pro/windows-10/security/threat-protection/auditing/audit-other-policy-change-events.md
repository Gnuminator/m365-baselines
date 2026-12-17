---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-other-policy-change-events
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "b9xNLxvqncxLDJMqBskykklHByg="
last_modified: Sun, 06 Dec 2026 06:34:52 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-other-policy-change-events
sha256: aeb14cf725b54985babe65ee2f9a20b085ccb4b5906defc9f221d42af19a1e93
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Other Policy Change Events - Windows 10

Audit Other Policy Change Events contains events about EFS Data Recovery Agent policy changes, changes in Windows Filtering Platform filter, status on Security policy settings updates for local Group Policy settings, Central Access Policy changes, and detailed troubleshooting events for Cryptographic Next Generation (CNG) operations.

**Event volume**: Low.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | IF | Yes | IF | Yes | IF - We do not recommend Success auditing because of event “5447: A Windows Filtering Platform filter has been changed”—this event generates many times during group policy updates and typically is used for troubleshooting purposes for Windows Filtering Platform filters. But you would still need to enable Success auditing for this subcategory if, for example, you must monitor changes in Boot Configuration Data or Central Access Policies. We recommend Failure auditing, to detect errors in applied Security settings which came from Group Policy, and failure events related to Cryptographic Next Generation (CNG) functions. |
| Member Server | IF | Yes | IF | Yes | IF - We do not recommend Success auditing because of event “5447: A Windows Filtering Platform filter has been changed”—this event generates many times during group policy updates and typically is used for troubleshooting purposes for Windows Filtering Platform filters. But you would still need to enable Success auditing for this subcategory if, for example, you must monitor changes in Boot Configuration Data or Central Access Policies. We recommend Failure auditing, to detect errors in applied Security settings which came from Group Policy, and failure events related to Cryptographic Next Generation (CNG) functions. |
| Workstation | IF | Yes | IF | Yes | IF - We do not recommend Success auditing because of event “5447: A Windows Filtering Platform filter has been changed”—this event generates many times during group policy updates and typically is used for troubleshooting purposes for Windows Filtering Platform filters. But you would still need to enable Success auditing for this subcategory if, for example, you must monitor changes in Boot Configuration Data or Central Access Policies. We recommend Failure auditing, to detect errors in applied Security settings which came from Group Policy, and failure events related to Cryptographic Next Generation (CNG) functions. |

**Events List:**

- [4714](event-4714)(S): Encrypted data recovery policy was changed.
- [4819](event-4819)(S): Central Access Policies on the machine have been changed.
- [4826](event-4826)(S): Boot Configuration Data loaded.
- [4909](event-4909)(-): The local policy settings for the TBS were changed.
- [4910](event-4910)(-): The group policy settings for the TBS were changed.
- [5063](event-5063)(S, F): A cryptographic provider operation was attempted.
- [5064](event-5064)(S, F): A cryptographic context operation was attempted.
- [5065](event-5065)(S, F): A cryptographic context modification was attempted.
- [5066](event-5066)(S, F): A cryptographic function operation was attempted.
- [5067](event-5067)(S, F): A cryptographic function modification was attempted.
- [5068](event-5068)(S, F): A cryptographic function provider operation was attempted.
- [5069](event-5069)(S, F): A cryptographic function property operation was attempted.
- [5070](event-5070)(S, F): A cryptographic function property modification was attempted.
- [5447](event-5447)(S): A Windows Filtering Platform filter has been changed.
- [6144](event-6144)(S): Security policy in the group policy objects has been applied successfully.
- [6145](event-6145)(F): One or more errors occurred while processing security policy in the group policy objects.
