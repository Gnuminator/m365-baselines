---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-dpapi-activity
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "4wB7yqEX6I+5A4NJIaWJwTddwAs="
last_modified: Sun, 06 Dec 2026 03:10:23 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-dpapi-activity
sha256: 3506a68b0b3d644c14b38df72442c7a8e0770a2a19f5d7ba5a4a6f47bf668374
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit DPAPI Activity - Windows 10

Audit [DPAPI](/en-us/previous-versions/ms995355%28v=msdn.10%29) Activity determines whether the operating system generates audit events when encryption or decryption calls are made into the data protection application interface ([DPAPI](/en-us/previous-versions/ms995355%28v=msdn.10%29)).

**Event volume**: Low.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | IF | IF | IF | IF | IF – Events in this subcategory typically have an informational purpose and it is difficult to detect any malicious activity using these events. It’s mainly used for DPAPI troubleshooting. |
| Member Server | IF | IF | IF | IF | IF – Events in this subcategory typically have an informational purpose and it is difficult to detect any malicious activity using these events. It’s mainly used for DPAPI troubleshooting. |
| Workstation | IF | IF | IF | IF | IF – Events in this subcategory typically have an informational purpose and it is difficult to detect any malicious activity using these events. It’s mainly used for DPAPI troubleshooting. |

**Events List:**

- [4692](event-4692)(S, F): Backup of data protection master key was attempted.
- [4693](event-4693)(S, F): Recovery of data protection master key was attempted.
- [4694](event-4694)(S, F): Protection of auditable protected data was attempted.
- [4695](event-4695)(S, F): Unprotection of auditable protected data was attempted.
