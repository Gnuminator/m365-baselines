---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-file-system
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "p6DYKHZuunE1gTm0BZvPlW3d8yQ="
last_modified: Fri, 04 Dec 2026 03:14:31 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-file-system
sha256: d97486b24ff36f617a0bc71527ea2fdb241347732b9c3d36e70de0dbe484be15
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit File System - Windows 10

Note

For more details about applicability on older operating system versions, read the article [Audit File System](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/dn319068%28v=ws.11%29).

Audit File System determines whether the operating system generates audit events when users attempt to access file system objects.

Audit events are generated only for objects that have configured system access control lists ([SACL](/en-us/windows/win32/secauthz/access-control-lists)s), and only if the type of access requested (such as Write, Read, or Modify) and the account making the request match the settings in the [SACL](/en-us/windows/win32/secauthz/access-control-lists).

If success auditing is enabled, an audit entry is generated each time any account successfully accesses a file system object that has a matching SACL. If failure auditing is enabled, an audit entry is generated each time any user unsuccessfully attempts to access a file system object that has a matching SACL.

These events are essential for tracking activity for file objects that are sensitive or valuable and require extra monitoring.

**Event volume**: Varies, depending on how file system [SACL](/en-us/windows/win32/secauthz/access-control-lists)s are configured.

No audit events are generated for the default file system [SACL](/en-us/windows/win32/secauthz/access-control-lists)s.

This subcategory allows you to audit user attempts to access file system objects, file system object deletion and permissions change operations and hard link creation actions.

Only one event, “[4658](event-4658): The handle to an object was closed,” depends on the [Audit Handle Manipulation](audit-handle-manipulation) subcategory (Success auditing must be enabled). All other events generate without any additional configuration.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | IF | IF | IF | IF | We strongly recommend that you develop a File System Security Monitoring policy and define appropriate [SACL](/en-us/windows/win32/secauthz/access-control-lists)s for file system objects for different operating system templates and roles. Do not enable this subcategory if you have not planned how to use and analyze the collected information. It is also important to delete non-effective, excess [SACL](/en-us/windows/win32/secauthz/access-control-lists)s. Otherwise the auditing log will be overloaded with useless information. Failure events can show you unsuccessful attempts to access specific file system objects. Consider enabling this subcategory for critical computers first, after you develop a File System Security Monitoring policy for them. |
| Member Server | IF | IF | IF | IF |  |
| Workstation | IF | IF | IF | IF |  |

**Events List:**

- [4656](event-4656)(S, F): A handle to an object was requested.
- [4658](event-4658)(S): The handle to an object was closed.
- [4660](event-4660)(S): An object was deleted.
- [4663](event-4663)(S): An attempt was made to access an object.
- [4664](event-4664)(S): An attempt was made to create a hard link.
- [4985](event-4985)(S): The state of a transaction has changed.
- [5051](event-5051)(-): A file was virtualized.
- [4670](event-4670)(S): Permissions on an object were changed.
