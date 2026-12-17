---
source: https://learn.microsoft.com/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-handle-manipulation
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "Zwta/gZPhTY0CV8RRs9ehidL+KY="
last_modified: Sun, 06 Dec 2026 06:34:43 GMT
learn_updated_at: 2026-04-27T20:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/audit-handle-manipulation
sha256: eab472805fc592b9e1ace53d85a4ae190c82a6f2a21ddf5db835e9ba38852806
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Audit Handle Manipulation - Windows 10

Audit Handle Manipulation enables generation of “4658: The handle to an object was closed” in [Audit File System](audit-file-system), [Audit Kernel Object](audit-kernel-object), [Audit Registry](audit-registry), [Audit Removable Storage](audit-removable-storage) and [Audit SAM](audit-sam) subcategories, and shows object’s handle duplication and close actions.

**Event volume**: High.

| Computer Type | General Success | General Failure | Stronger Success | Stronger Failure | Comments |
| --- | --- | --- | --- | --- | --- |
| Domain Controller | No | No | No | No | Typically, information about the duplication or closing of an object handle has little to no security relevance and is hard to parse or analyze. There is no recommendation to enable this subcategory for Success or Failure auditing, unless you know exactly what you need to monitor in Object’s Handles level. |
| Member Server | No | No | No | No | Typically, information about the duplication or closing of an object handle has little to no security relevance and is hard to parse or analyze. There is no recommendation to enable this subcategory for Success or Failure auditing, unless you know exactly what you need to monitor in Object’s Handles level. |
| Workstation | No | No | No | No | Typically, information about the duplication or closing of an object handle has little to no security relevance and is hard to parse or analyze. There is no recommendation to enable this subcategory for Success or Failure auditing, unless you know exactly what you need to monitor in Object’s Handles level. |

**Events List:**

- [4658](event-4658)(S): The handle to an object was closed.
- [4690](event-4690)(S): An attempt was made to duplicate a handle to an object.
- 4658(S): The handle to an object was closed. For a description of the event, see *[4658](event-4658)(S): The handle to an object was closed.* in the Audit File System subcategory. This event doesn’t generate in the Audit Handle Manipulation subcategory, but you can use this subcategory to enable it.
