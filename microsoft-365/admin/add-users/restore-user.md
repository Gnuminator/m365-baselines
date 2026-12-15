---
source: https://learn.microsoft.com/microsoft-365/admin/add-users/restore-user
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Z+6Z4D8hHM0bz9i/iTSu80+d0+g="
last_modified: Fri, 11 Dec 2026 21:53:14 GMT
learn_updated_at: 2026-12-11T21:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/restore-user?view=o365-worldwide
sha256: b6190b86353add5b16db375ce49b71a586896c715f294813f88c3cbc1f4db4dc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Restore a user - Microsoft 365 admin

When you restore a user account within 30 days of deleting it, the account and all associated data are restored. The user can sign in with their same work or school account. Their mailbox is fully restored.

To find out how much time remains to restore a specific user account, [contact support](../get-help-support).

Tip

- Make sure enough Microsoft 365 licenses are available to assign to the account.
- If your business uses Active Directory on-premises, see [How to restore deleted user accounts in Microsoft 365, Azure, and Intune](/en-us/microsoft-365/troubleshoot/active-directory/restore-deleted-user-accounts).

## Restore one or more user accounts

You must be a [User Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#user-administrator) to do these steps.

1. In the [Microsoft 365 admin center](https://admin.cloud.microsoft/), go to **Users** &gt; **Deleted users**. (Or, go directly to the [Deleted users page](https://go.microsoft.com/fwlink/p/?linkid=2071581).)
2. On the **Deleted users** page, select the name of the user you want to restore, and then select **Restore user**. To restore multiple deleted accounts, select multiple users.

    If you don't see the user account you're looking for on the **Deleted users** page, it might be that too much time has elapsed since the user account was deleted. In this case, [Get support for Microsoft 365 for business](../get-help-support).
3. Follow the prompts to set their password, and then select **Restore**.
4. If the user is successfully restored, select **Print** to print the user name and password information, and then securely send it to the user.

    If you encounter a user name conflict or proxy address conflict, see Restore a user that has a user name conflict or Restore a user that has a proxy address conflict in this article.
5. After you restore the user, add a license if you want them to use Microsoft 365.

Make sure to notify the user that their password changed and follow up with them.

## Restore a user that has a user name conflict

A user name conflict occurs when you delete a user account, create a new account with the same user name (for the same or a different user), and then try to restore the deleted account.

To resolve the conflict, replace the active user account with the one you're restoring, or assign a different user name to the account you're restoring. Follow these steps:

1. In the [Microsoft 365 admin center](https://admin.cloud.microsoft/), go to **Users** &gt; **Deleted users**. (Or, go directly to the [Deleted users page](https://go.microsoft.com/fwlink/p/?linkid=2071581).)
2. On the **Deleted users** page, select the names of the users you want to restore, and then select **Restore user**.

    Note

    If two or more user accounts fail to be restored, an error message tells you that the restore operation failed for some users. View the log to see which users weren't restored, and then restore the failed accounts one at a time.
3. Follow the prompts to set the password and select **Restore**.
4. If a message appears saying there's a problem restoring the account, take one of the following steps:

    - Cancel the restore and rename the current active user. Then try the restore again.
    - Type a new primary email address for the user and select **Restore**.
5. Review the results, and then select **Close**.

## Restore a user that has a proxy address conflict

A proxy address conflict occurs when you delete a user account that contains a proxy address, assign the same proxy address to another account, and then try to restore the deleted account. Follow these steps to fix this issue.

You must have the [User Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#user-administrator) role assigned to perform this procedure.

1. In the [Microsoft 365 admin center](https://admin.cloud.microsoft/), go to **Users** &gt; **Deleted users**. (Or, go directly to the [Deleted users page](https://go.microsoft.com/fwlink/p/?linkid=2071581).)
2. On the **Deleted users** page, select the user you want to restore, and then select **Restore user**.
3. On the **Restore** page, follow the prompts to set the password and select **Restore**. Any conflicting proxy addresses are automatically removed from the user you're restoring.
4. Review the results, and then select **Close**.
