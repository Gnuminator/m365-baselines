---
source: https://learn.microsoft.com/intune-education/troubleshoot-groups-intune-for-edu
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ua0/DxfvnfPxxay3AckZG39Us2s="
last_modified: Sat, 05 Dec 2026 20:45:15 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/troubleshoot-groups-intune-for-edu
sha256: e6ab5ddd76ed1e2b6df03d831c075af3aa2a5d928e20f91263116e08e23c6c04
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot groups in Intune for Education - Intune for Education

**Applies to**:

- Windows
- iOS/iPadOS

This article answers common questions about creating and editing groups in Intune for Education.

## Why can't I edit the default groups?

When you create your account, Intune for Education creates a set of default, tenant-level groups. These groups, called **All Users** and **All Devices**, can't be changed. After you import your school and teacher records from School Data Sync, Intune creates more groups, called **All Teachers** and **All Students**. These groups can't be changed either.

## Why does the same subgroup appear under two groups?

In rare situations, you might end up with the same subgroup underneath two groups. If this problem occurs, move the subgroup higher in the group hierarchy. For more information, see [Edit groups in Intune for Education](edit-groups-intune-for-edu).

## Why can't I edit dynamic groups?

Intune for Education lets you pick from a subset of dynamic attributes in the Microsoft Intune admin center. If the attribute that you want to edit isn't visible in the Intune for Education portal, you must edit it in the Microsoft Intune admin center.

## Why can't I edit a specific group?

Certain admins in your organization have permission to use both Microsoft Intune and Intune for Education to create special groups. If you can't edit a group, it's likely that it was created in Microsoft Intune and you don't have permissions to modify it.
