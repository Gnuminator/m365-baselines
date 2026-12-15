---
source: https://learn.microsoft.com/entra/backup/configure-hard-deletion-protection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/jCxijqjTScXGN29Yj6me/xvnVc="
last_modified: Tue, 08 Dec 2026 08:59:52 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/backup/configure-hard-deletion-protection
sha256: 1e44e31e1916d5db4d6278621091e707a4107836bb2ebea1f56c9a52003b6167
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Hard Deletion Protection in Microsoft Entra (preview) - Microsoft Entra

Hard Deletion Protection helps protect critical Microsoft Entra objects from immediate permanent deletion. When you enable protection for an object, the object can still be soft deleted and restored. However, it can't be permanently deleted during the first seven days after it's soft deleted.

Identity administrators can use this article to enable Hard Deletion Protection and view protected objects. To complete the task, you need the **Microsoft Entra Backup Administrator** role and an existing supported object.

Important

Hard Deletion Protection is in preview.

Protection is permanent. After you enable Hard Deletion Protection for an object, you can't remove or undo the protection.

If you enable protection unintentionally, soft delete the object and wait seven days before you permanently delete it.

## Prerequisites

- An active Microsoft Entra user with the **Microsoft Entra Backup Administrator** role.
- No additional license is required for the currently supported object types.

Hard Deletion Protection supports:

- Users.
- Cloud-only groups.
- Applications.
- Service principals.

Note

Microsoft Entra Agent ID objects are supported through their underlying user, application, and service principal object types.

## Understand deletion and restoration behavior

Hard Deletion Protection doesn't prevent soft deletion. It gives you time to investigate and restore an object before permanent deletion is allowed.

- The seven-day protection window starts at the time the object is soft deleted.
- Attempts to permanently delete the object during the seven-day window are blocked.
- After the seven-day window ends, the object can be permanently deleted.
- If you restore the object, Hard Deletion Protection remains enabled.
- If the restored object is soft deleted again, a new seven-day protection window starts.
- Enabling Hard Deletion Protection is recorded in the Microsoft Entra audit logs.

When a selected set includes a protected object, the permanent-deletion action is blocked.

## Enable Hard Deletion Protection

In the Microsoft Entra admin center, you can protect up to 20 objects of one object type in each operation. Objects that already have protection enabled aren't available for selection.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a **Microsoft Entra Backup Administrator**.
2. Browse to **Backup and recovery** &gt; **Hard deletion protection**.

    ![Screenshot of the Hard deletion protection page with the Add protection button and permanent-protection warning.](media/configure-hard-deletion-protection/hard-deletion-protection-page.png#lightbox)
3. Select **Add protection**.
4. Select one supported object type.
5. Search for and select up to 20 objects of that type.

    ![Screenshot of the Select objects pane with Users selected, an Add control for object IDs, and the permanent-protection warning.](media/configure-hard-deletion-protection/select-hard-deletion-protection-objects.png#lightbox)
6. Review the permanent-protection warning, and then select **Save**.
7. Review the protected-object counts on the **Hard deletion protection** page. To view protected objects of a specific type, select the corresponding link.
