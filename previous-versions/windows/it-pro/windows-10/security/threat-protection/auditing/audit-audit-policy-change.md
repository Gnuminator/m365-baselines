---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-audit-policy-change
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "ECl8vmRGYgyu6OXBM4sWUtjEYL4="
last_modified: Fri, 04 Dec 2026 06:23:34 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-audit-policy-change
sha256: 3a34689ae1875b890d5aa8ac9e61f3fabaefb3a1b7b94c0dc7623b5850ab5a52
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Audit Policy Change - Windows 10

Audit Audit Policy Change determines whether the operating system generates audit events when changes are made to audit policy.

**Event volume**: Low.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | Yes | No | Yes | No | Almost all events in this subcategory have security relevance and should be monitored. This subcategory doesn’t have Failure events, so there is no recommendation to enable Failure auditing for this subcategory. |
| Member Server | Yes | No | Yes | No | Almost all events in this subcategory have security relevance and should be monitored. This subcategory doesn’t have Failure events, so there is no recommendation to enable Failure auditing for this subcategory. |
| Workstation | Yes | No | Yes | No | Almost all events in this subcategory have security relevance and should be monitored. This subcategory doesn’t have Failure events, so there is no recommendation to enable Failure auditing for this subcategory. |

Changes to audit policy that are audited include:

- Changing permissions and audit settings on the audit policy object (by using “auditpol /set /sd” command).
- Changing the system audit policy.
- Registering and unregistering security event sources.
- Changing per-user audit settings.
- Changing the value of CrashOnAuditFail.
- Changing audit settings on an object (for example, modifying the system access control list ([SACL](/en-us/windows/win32/secauthz/access-control-lists)) for a file or registry key).

>
> **Note** [SACL](/en-us/windows/win32/secauthz/access-control-lists) change auditing is performed when a SACL for an object has changed and the Policy Change category is configured. Discretionary access control list (DACL) and owner change auditing are performed when Object Access auditing is configured and the object's SACL is set for auditing of the DACL or owner change.

- Changing anything in the Special Groups list.

The following events will be enabled with Success auditing in this subcategory:

- [4902](event-4902)(S): The Per-user audit policy table was created.
- [4907](event-4907)(S): Auditing settings on object were changed.
- [4904](event-4904)(S): An attempt was made to register a security event source.
- [4905](event-4905)(S): An attempt was made to unregister a security event source.

All other events in this subcategory will be logged regardless of the "Audit Policy Change" setting.

**Events List:**

- [4715](event-4715)(S): The audit policy (SACL) on an object was changed.
- [4719](event-4719)(S): System audit policy was changed.
- [4817](event-4817)(S): Auditing settings on object were changed.
- [4902](event-4902)(S): The Per-user audit policy table was created.
- [4906](event-4906)(S): The CrashOnAuditFail value has changed.
- [4907](event-4907)(S): Auditing settings on object were changed.
- [4908](event-4908)(S): Special Groups Logon table modified.
- [4912](event-4912)(S): Per User Audit Policy was changed.
- [4904](event-4904)(S): An attempt was made to register a security event source.
- [4905](event-4905)(S): An attempt was made to unregister a security event source.
