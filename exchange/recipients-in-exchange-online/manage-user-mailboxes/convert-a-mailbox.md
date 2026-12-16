---
source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/manage-user-mailboxes/convert-a-mailbox
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ULRgm4J/973uetouc/TRfP+1s/k="
last_modified: Wed, 09 Dec 2026 21:52:36 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/convert-a-mailbox
sha256: c12e20e6a9d3bae0aad1b4798f83e3d8d20a0684aad8b5a0a33f953a8348dede
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Convert a mailbox in Exchange Online

You can use the Exchange admin center (EAC) for the following types of mailbox conversions:

- User mailbox to shared mailbox.
- Shared mailbox to user mailbox.

Other types of mailbox conversions require Exchange Online PowerShell:

- User mailbox to resource (room or equipment) mailbox
- Shared mailbox to resource mailbox
- Resource mailbox to user mailbox
- Resource mailbox to shared mailbox

## What do you need to know before you begin?

- Estimated time to complete: 5 minutes.
- You need to be assigned permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Recipients" entry in the [Feature permissions in Exchange Online](../../permissions-exo/feature-permissions) topic.
- If your organization uses a hybrid Exchange environment, you need to manage your mailboxes using on-premises Exchange management tools.

    - To convert a mailbox in a hybrid environment that was provisioned in Exchange Online but not migrated, you need to convert the remote mailbox object using the Exchange Management Shell in on-premises Exchange:

        ```powershell
        Set-RemoteMailbox <MailboxIdentity> -Type <Regular | Shared | Room | Equipment>
        ```
    - If the mailbox was previously migrated to Exchange Online, you also need to update the mailbox object in Exchange Online. For more information, see:

        - Use the Exchange admin center to convert a mailbox
        - Use Exchange Online PowerShell to convert a mailbox

## Use the Exchange admin center to convert a mailbox

1. In the EAC, go to **Recipients &gt; Mailboxes**.
2. Select the mailbox that you want to convert.
3. From the **More actions** pane, click **Convert to regular mailbox** or **Convert to shared mailbox**.
4. In the pane that opens up, select **Confirm**.

    The mailbox is converted from its present type to its other type, and the notification message **Mailbox converted successfully is displayed**.

## Use Exchange Online PowerShell to convert a mailbox

To convert a mailbox, use the following syntax:

```PowerShell
Set-Mailbox -Identity <MailboxIdentity> -Type <Regular | Room | Equipment | Shared>
```

This example converts the shared mailbox named MarketingDept1 to a user mailbox.

```PowerShell
Set-Mailbox -Identity MarketingDept1 -Type Regular
```

For detailed syntax and parameter information, see [Set-Mailbox](/en-us/powershell/module/exchangepowershell/set-mailbox).
