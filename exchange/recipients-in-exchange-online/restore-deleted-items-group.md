---
source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/restore-deleted-items-group
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "2FxaV6MQk8QALcIOFemy5O4O8pc="
last_modified: Thu, 10 Dec 2026 01:10:26 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/restore-deleted-items-group
sha256: 722b5f8ce0bdc30aad04cb535cc7725dcaa0907bde998f86a615000348067acb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Restore deleted email conversations from Microsoft 365 Groups

If you have accidentally deleted any email conversations from Microsoft 365 Group and are looking for a way to restore the email conversation, you can restore them using one of the following options:

- Restore deleted items from OWA
- Use `Restore-RecoverableItems` command

## Restore the deleted items from Outlook Web Application (OWA)

**Prerequisite**:

- Ensure [Folders and Rules feature for Microsoft 365 groups](/en-us/microsoft-365/enterprise/manage-folders-and-rules-feature) is enabled.
- Ensure you're the owner of the group to and from which you're trying to restore the deleted items.

1. Sign in to OWA.
2. Select the Microsoft 365 Group.
3. If **Deleted Items** folder isn't visible, right click on the group, and select **Create new subfolder** option.
4. Enter the name of the folder, and select **Save** to create a folder.

    You can expand the group now and see the **Deleted Items** folder along with the new folder you created.
5. Select the **Deleted Items** folder, select the messages that need to be restored, and select **Restore**.

    ![restored-item-in-outlook](../exchangeonline/media/restored-deleted-item-group.jpg)

    The messages are restored under **Inbox** folder of the Microsoft 365 group.

## Use Restore-RecoverableItems command

If the deleted messages aren't present under **Deleted Items** folder, do the following:

Prerequisite:

- Ensure you're a tenant admin to use this command.

    1. Sign in to EXO PowerShell.
    2. Use the following command to restore all emails from `RecoverableItems` folder to **Inbox**:

    ```PowerShell
    Restore-RecoverableItems -Identity <M365GroupEmailAddress>
    ```

You can further filter the message to be restored by using various options mentioned in [`Restore-RecoverableItems`](/en-us/powershell/module/exchangepowershell/restore-recoverableitems).

For example:

![example-of-the-command-to-restore](../exchangeonline/media/example-restored-items.png)

## Related article

[Restore a deleted Microsoft 365 group](/en-us/microsoft-365/admin/create-groups/restore-deleted-group)
