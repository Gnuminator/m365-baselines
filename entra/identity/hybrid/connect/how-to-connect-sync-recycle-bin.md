---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-sync-recycle-bin
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "6K3X0egRGHFMFuxtpBwnBrxKbHE="
last_modified: Tue, 08 Dec 2026 13:48:33 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-recycle-bin
sha256: a69454e8d0f9dd527eac8cf2c76725971711b357f6821c6d1d0d59c0b486dad1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Connect Sync: Enable AD recycle bin - Microsoft Entra ID

We recommend that you enable the Active Directory Recycle Bin feature for your on-premises instances of Active Directory (AD) that are synchronized to Microsoft Entra ID.

If you accidentally deleted an on-premises AD user object and restore it using the feature, Microsoft Entra ID restores the corresponding Microsoft Entra user object. For information about restoring Active Directory objects, see [Scenario overview for restoring deleted Active Directory objects](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/dd379542%28v=ws.10%29).

To learn how to enable the Active Directory Recycle Bin feature, see [Active Directory Administrative Center enhancements](/en-us/windows-server/identity/ad-ds/get-started/adac/introduction-to-active-directory-administrative-center-enhancements--level-100-#ad_recycle_bin_mgmt).

## Benefits of enabling the AD recycle bin

This feature helps with restoring Microsoft Entra user objects by doing the following:

- If you accidentally deleted an on-premises AD user object, the corresponding Microsoft Entra user object is deleted in the next sync cycle. By default, Microsoft Entra ID keeps the deleted Microsoft Entra user object in soft-deleted state for 30 days.
- If you have on-premises AD Recycle Bin feature enabled, you can restore the deleted on-premises AD user object without changing its Source Anchor value. When the recovered on-premises AD user object is synchronized to Microsoft Entra ID, Microsoft Entra ID restores the corresponding soft-deleted Microsoft Entra user object. For information about Source Anchor attribute, refer to article [Microsoft Entra Connect: Design concepts](plan-connect-design-concepts#sourceanchor).
- If you do not have on-premises AD Recycle Bin feature enabled, you may be required to create an AD user object to replace the deleted object. If Microsoft Entra Connect Synchronization Service is configured to use system-generated AD attribute (such as ObjectGuid) for the Source Anchor attribute, the newly created AD user object won't have the same Source Anchor value as the deleted AD user object. When the newly created AD user object is synchronized to Microsoft Entra ID, Microsoft Entra ID creates a new Microsoft Entra user object instead of restoring the soft-deleted Microsoft Entra user object.

Note

By default, Microsoft Entra ID keeps deleted Microsoft Entra user objects in soft-deleted state for 30 days before they are permanently deleted. However, administrators can accelerate the deletion of such objects. Once the objects are permanently deleted, they can no longer be recovered, even if on-premises AD Recycle Bin feature is enabled.
