---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-kernel-object
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "mvYIoWqP4Jwue5+pOPzeMYIZz20="
last_modified: Fri, 04 Dec 2026 20:15:20 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-kernel-object
sha256: 92ca96ea22fe3c63d61f3513b19890221f25dbd3b637cb027d8e0bfc544895dd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Kernel Object - Windows 10

Audit Kernel Object determines whether the operating system generates audit events when users attempt to access the system kernel, which includes mutexes and semaphores.

Only kernel objects with a matching system access control list ([SACL](/en-us/windows/win32/secauthz/access-control-lists)) generate security audit events. The audits generated are usually useful only to developers.

Typically, kernel objects are given SACLs only if the AuditBaseObjects or AuditBaseDirectories auditing options are enabled.

The “[Audit: Audit the access of global system objects](/en-us/previous-versions/windows/it-pro/windows-server-2012-R2-and-2012/jj852233%28v=ws.11%29)” policy setting controls the default SACL of kernel objects.

**Event volume**: High.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | No | No | No | No | Typically Kernel object auditing events have little to no security relevance and are hard to parse or analyze. Also, the volume of these events is typically very high. There is no recommendation to enable this subcategory, unless you know exactly what you need to monitor at the Kernel objects level. |
| Member Server | No | No | No | No | Typically Kernel object auditing events have little to no security relevance and are hard to parse or analyze. Also, the volume of these events is typically very high. There is no recommendation to enable this subcategory, unless you know exactly what you need to monitor at the Kernel objects level. |
| Workstation | No | No | No | No | Typically Kernel object auditing events have little to no security relevance and are hard to parse or analyze. Also, the volume of these events is typically very high. There is no recommendation to enable this subcategory, unless you know exactly what you need to monitor at the Kernel objects level. |

**Events List:**

- [4656](event-4656)(S, F): A handle to an object was requested.
- [4658](event-4658)(S): The handle to an object was closed.
- [4660](event-4660)(S): An object was deleted.
- [4663](event-4663)(S): An attempt was made to access an object.
