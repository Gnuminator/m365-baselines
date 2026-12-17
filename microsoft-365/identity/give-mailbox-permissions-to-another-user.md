---
source: https://learn.microsoft.com/microsoft-365/identity/give-mailbox-permissions-to-another-user
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "oW8kd+hNyZ1C6IIssTT0jhOsLhY="
last_modified: Tue, 15 Dec 2026 18:51:51 GMT
learn_updated_at: 2026-12-15T17:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/identity/give-mailbox-permissions-to-another-user?view=o365-worldwide
sha256: 988941c18daf86f4236e32b40bc23d6b3802231a4e7814b02b9ac923f64fe8f5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Give mailbox permissions to another user - Admin Help

As an administrator, you might have company requirements to allow some users to have access to another user's mailbox. For example, you might want to enable an assistant to send or read email from their manager's mailbox. Or you might want to give one of your users the ability to send email on behalf of another user. This article describes how to set up mailbox permissions, access another user's mailbox, and send email on behalf of another user.

If you're looking for information about creating and managing shared mailboxes, check out [Create a shared mailbox](/en-us/microsoft-365/admin/email/create-a-shared-mailbox).

And if you're an end user who wants to grant email and calendar access to someone else, see [About delegates: Allow someone to manage your mail and calendar in Outlook](https://support.microsoft.com/en-gb/office/about-delegates-allow-someone-to-manage-your-mail-and-calendar-in-outlook-41c40c04-3bd1-4d22-963a-28eafec25926).

## Set up mailbox permissions

The first step to setting up permissions is deciding which actions you want to allow the other user to take in the given mailbox. You can allow a user to read email messages from the mailbox, send email messages on behalf of another user, or send email messages as if they were sent from that mailbox. Permissions can only be set up within the current organization. It's not possible to set up mailbox permissions for users in another organization.

Read the following sections for the task you want to complete:

- [Read email from another user's mailbox](give-mailbox-permissions-to-another-user#read-email-in-another-users-mailbox)
- [Send email from another user's mailbox](give-mailbox-permissions-to-another-user#send-email-from-another-users-mailbox)
- [Send email on behalf of another user](give-mailbox-permissions-to-another-user#send-email-on-behalf-of-another-user)

Note

Once permissions are set, it can take up to 60 minutes for the changes to propagate through the system and be in effect.

## Access another person's mailbox

After permissions are set and access is granted, users have a few different options to access a mailbox. See [Share and access another person's mailbox or folder in Outlook](https://support.microsoft.com/en-us/office/share-and-access-another-person-s-mailbox-or-folder-in-outlook-a909ad30-e413-40b5-a487-0ea70b763081).

## Send email from another user's mailbox

::: moniker range="o365-worldwide"

1. In the Microsoft 365 admin center, go to **Users** &gt; [Active users](https://go.microsoft.com/fwlink/p/?linkid=834822).
2. Select the name of the user (from whom you plan to give a sending permission) to open their properties pane.
3. On the **Mail** tab, select **Send as permissions**.
4. Select **Add permissions**, then choose the name of the person who you want this user to be able to send as.
5. Select **Add**.

::: moniker-end

::: moniker range="o365-21vianet"

1. In the Microsoft 365 admin center, go to **Users** &gt; [Active users](https://go.microsoft.com/fwlink/p/?linkid=834822).
2. Select the user you want, expand **Mail Settings**, and then Select **Edit** next to **Mailbox permissions**.
3. Next to **Send as**, select **Edit**.
4. Select **Add permissions**, then choose the name of the person who you want this user to be able to send as.
5. Select **Add**.

::: moniker-end

## Read email in another user's mailbox

::: moniker range="o365-worldwide"

1. In the Microsoft 365 admin center, go to **Users** &gt; [Active users](https://go.microsoft.com/fwlink/p/?linkid=834822).
2. Select a user (whose mailbox you want to allow to be read) to open their properties pane.
3. On the **Mail** tab, select **Read and manage permissions**.
4. Select **Add permissions**, then choose the name of the user or users that you want to allow to read email from this mailbox.
5. Select **Add**.

Note

**Read** and **Manage** permissions are called **Full Access** permission when granted in the [Exchange admin center](https://go.microsoft.com/fwlink/p/?linkid=2059104). This permission allows the assigned user mailbox to read and manage emails in the user mailbox on which the permission is assigned. Full Access permission doesn't grant **Send as** or **Send on behalf** permissions.

::: moniker-end

::: moniker range="o365-21vianet"

1. In the Microsoft 365 admin center, go **Users** &gt; [Active users](https://go.microsoft.com/fwlink/p/?linkid=850628).
2. Select a user, expand **Mail Settings**, and then select **Edit** next to **Mailbox permissions**.
3. Next to **Read and manage**, select **Edit**.
4. Select **Add permissions**, then choose the name of the user or users that you want to allow to read email from this mailbox.
5. Select **Add**.

::: moniker-end

## Send email on behalf of another user

::: moniker range="o365-worldwide"

1. In the Microsoft 365 admin center, go to **Users** &gt; [Active users](https://go.microsoft.com/fwlink/p/?linkid=834822).
2. Select the name of the user (from whom you plan to give a **Send on behalf** permission) to open their properties pane.
3. On the **Mail** tab, select **Send on behalf of permissions**.
4. Select **Add permissions**, then choose the name of the user or users that you want to allow to send email on behalf of this mailbox.
5. Select **Add**.

::: moniker-end

::: moniker range="o365-21vianet"

1. In the Microsoft 365 admin center, go to **Users** &gt; [Active users](https://go.microsoft.com/fwlink/p/?linkid=834822).
2. Select a user, expand **Mail Settings**, and then select **Edit** next to **Mailbox permissions**.
3. Next to **Send on behalf**, select **Edit**.
4. Select **Add permissions**, then choose the name of the user or users that you want to allow to send email on behalf of this mailbox.
5. Select **Add**.

::: moniker-end

Note

The **Send As** and **Send on Behalf** permissions don't work in Outlook Desktop client with the `HiddenFromAddressListsEnabled` parameter on the mailbox set to `True`, because those permissions require the mailbox to be visible in Outlook via the Global Address List.
