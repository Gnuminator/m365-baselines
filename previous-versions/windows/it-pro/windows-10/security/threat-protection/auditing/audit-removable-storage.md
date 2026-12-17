---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-removable-storage
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "G/Lrainwfvvc/3L8+38aUJbli9w="
last_modified: Sat, 05 Dec 2026 05:49:50 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-removable-storage
sha256: 601f5a06ae3f8363c810f64cc94f8dc185973b8ee058d9e9c3bf4e0343e95534
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Removable Storage - Windows 10

Audit Removable Storage allows you to audit user attempts to access file system objects on a removable storage device. A security audit event is generated for all objects and all types of access requested, with no dependency on object’s [SACL](/en-us/windows/win32/secauthz/access-control-lists).

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | Yes | Yes | Yes | Yes | This subcategory will help identify when and which files or folders were accessed or modified on removable devices. It is often useful to track actions with removable storage devices and the files or folders on them, because malicious software very often uses removable devices as a method to get into the system. At the same time, you will be able to track which files were written or executed from a removable storage device. You can track, for example, actions with files or folders on USB flash drives or sticks that were inserted into domain controllers or high value servers, which is typically not allowed. We recommend Failure auditing to track failed access attempts. |
| Member Server | Yes | Yes | Yes | Yes |  |
| Workstation | Yes | Yes | Yes | Yes |  |

**Events List:**

- [4656](event-4656)(S, F): A handle to an object was requested.
- [4658](event-4658)(S): The handle to an object was closed.
- [4663](event-4663)(S): An attempt was made to access an object.
