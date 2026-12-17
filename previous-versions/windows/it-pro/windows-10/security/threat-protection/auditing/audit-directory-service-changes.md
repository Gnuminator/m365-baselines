---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-directory-service-changes
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "54zhJ2Z9HEKdngjsuE6mHwYt6Os="
last_modified: Fri, 04 Dec 2026 15:05:14 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-directory-service-changes
sha256: 282cf247aa99c7ee1afea3f6919022cc5992ff54c71c1ae8c7f13444b403a31f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Directory Service Changes - Windows 10

Audit Directory Service Changes determines whether the operating system generates audit events when changes are made to objects in Active Directory Domain Services (AD DS).

Auditing of directory service objects can provide information about the old and new properties of the objects that were changed.

Audit events are generated only for objects with configured system access control lists ([SACLs](/en-us/windows/win32/secauthz/access-control-lists)), and only when they are accessed in a manner that matches their [SACL](/en-us/windows/win32/secauthz/access-control-lists) settings. Some objects and properties do not cause audit events to be generated due to settings on the object class in the schema.

This subcategory only logs events on domain controllers.

**Event volume**: High on domain controllers.

This subcategory triggers events when an Active Directory object was modified, created, undeleted, moved, or deleted.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | Yes | No | Yes | No | It is important to track actions related to high value or critical Active Directory objects, for example, changes to [AdminSDHolder](/en-us/previous-versions/technet-magazine/ee361593%28v=msdn.10%29) container or Domain Admins group objects. This subcategory shows you what actions were performed. If you want to track failed access attempts for Active Directory objects you need to take a look at [Audit Directory Service Access](audit-directory-service-access) subcategory. For recommendations for using and analyzing the collected information, see the ***Security Monitoring Recommendations*** sections. Also, develop an Active Directory auditing policy ([SACL](/en-us/windows/win32/secauthz/access-control-lists) design for specific classes, operation types which need to be monitored for specific Organizational Units, and so on) so you can audit only the access attempts that are made to specific important objects. This subcategory doesn’t have Failure events, so there is no recommendation to enable Failure auditing for this subcategory. |
| Member Server | No | No | No | No | This subcategory makes sense only on domain controllers. |
| Workstation | No | No | No | No | This subcategory makes sense only on domain controllers. |

**Events List:**

- [5136](event-5136)(S): A directory service object was modified.
- [5137](event-5137)(S): A directory service object was created.
- [5138](event-5138)(S): A directory service object was undeleted.
- [5139](event-5139)(S): A directory service object was moved.
- [5141](event-5141)(S): A directory service object was deleted.
