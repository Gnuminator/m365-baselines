---
source: https://learn.microsoft.com/microsoft-365/admin/create-groups/manage-groups
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WgAV7WXT6H/UJ70yWKDSE3FHj1E="
last_modified: Fri, 04 Dec 2026 04:45:57 GMT
learn_updated_at: 2026-11-19T00:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/admin/create-groups/manage-groups?view=o365-worldwide
sha256: b103667dbce1ce09e934bf9ae26dc521fd806f130a772cf3cfe8d3f5c068f95a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage a group in the admin center - Microsoft 365 admin

After you have [created a Microsoft 365 group](create-groups) and added group members, you can configure your group. You can edit the group name or description, manage owners or members, and specify whether external senders can email the group and whether to send copies of group conversations to members.

Go to the Microsoft 365 admin center at [https://admin.cloud.microsoft](https://go.microsoft.com/fwlink/p/?linkid=2024339).

## Edit the group name or description

1. In the admin center, expand **Teams & groups**, and then click [**Active teams & groups**](https://go.microsoft.com/fwlink/p/?linkid=2052855).
2. Select the group that you want to edit, and then click **Edit name and description**.
3. Update the name and description, and then select **Save**.

## Change the email address or email domain of the group

You can change the email address of a Microsoft 365 group or Microsoft Teams by using the Microsoft 365 admin center. Just select the group and select @edit email address.

You can also use the following EXO PowerShell command to change the primary SMTP address of a Microsoft 365 group/Teams:

```powershell
Set-UnifiedGroup <Group Name> -PrimarySmtpAddress <new SMTP Address>
```

Example:

```powershell
Set-UnifiedGroup Marketing -PrimarySmtpAddress marketing@contoso.com
```

## Manage group owners and members

1. In the admin center, expand **Teams & groups**, and then click [**Active teams & groups**](https://go.microsoft.com/fwlink/p/?linkid=2052855).
2. Click the name of the group you want to manage to open the settings pane.
3. On the **Membership** tab, choose if you want to manage **Owners** or **Members**.
4. Choose **Add** to add someone or click **X** to remove someone.
5. Click **Close**.

## Send copies of conversations to group members' inboxes

When you use the admin center to create a group, by default users do not get copies of group emails sent to their inboxes though users get copies of group meeting invitations sent to their inboxes. They'll need to go to the group to see conversations. You can change this setting in the admin center.

When you turn this setting on, group members will get a copy of group emails and meeting invitations sent to their Outlook Inbox. They can read and delete this copy of the email and not affect anyone else. In the Group inbox, a copy of the email still exists.

Group members can opt out of receiving these emails by choosing to stop following the group in Outlook.

1. In the admin center, expand **Teams & groups**, and then click [**Active teams & groups**](https://go.microsoft.com/fwlink/p/?linkid=2052855).
2. Click the name of the group you want to manage to open the settings pane.
3. On the **Settings** tab, select **Send copies of group conversations and events to group members** if you want members to receive copies of group messages and calendar items in their own inbox.
4. Select **Save**.

## Let people outside the organization email the group

This option is great if you want to have a company email address such as info@contoso.com.

1. In the admin center, expand **Teams & groups**, and then click [**Active teams & groups**](https://go.microsoft.com/fwlink/p/?linkid=2052855).
2. Click the name of the group you want to manage to open the settings pane.
3. In the admin center groups list, select the name of the group you want to change, and then on the **Settings** tab, select **Let people outside the organization to email this group**.
4. Select **Save**.

Note

It may take up to 30 minutes before users outside the organization can email the group.

## Permanently delete a Microsoft 365 group

Sometimes you may want to permanently purge a group without waiting for the 30 day soft-deletion period to expire. To do that, start PowerShell and run this command to get the object ID of the group:

First, install Microsoft Graph PowerShell.

Then run the following command:

```powershell
Connect-MgGraph -Scopes "Group.ReadWrite.All"
```

Then use this command to list deleted groups:

```powershell
Get-MgDirectoryDeletedGroup
```

Note down the ID of group you are looking to permenantly delete and then run the following command:

```powershell
Remove-MgDirectoryDeletedItem -DirectoryObjectId <ID of the group to be permenantly deleted>
```

To confirm that the group has been successfully purged, run the *Get-MgDirectoryDeletedItem* cmdlet again to confirm that the group no longer appears on the list of soft-deleted groups. In some cases it may take as long as 24 hours for the group and all of its data to be permanently deleted.
