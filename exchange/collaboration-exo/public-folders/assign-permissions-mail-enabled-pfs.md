---
source: https://learn.microsoft.com/exchange/collaboration-exo/public-folders/assign-permissions-mail-enabled-pfs
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "DVz+8xgEV5YW+94jk3ZHtbBgBGw="
last_modified: Thu, 10 Dec 2026 01:08:29 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/collaboration-exo/public-folders/assign-permissions-mail-enabled-pfs
sha256: fad1a406d60530db17c8f1135e65f67597ccc63d054be31dacc10ddc23b6b70d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Assign "Send As" or "Send on Behalf" permissions for mail-enabled public folders in Exchange Online

You can assign either "Send As" or "Send on Behalf" permissions for mail-enabled public folders to users in Microsoft Exchange Online.

## What do you need to know before you begin?

- Estimated time to complete this task: 5 minutes.
- You need to be assigned permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Public folders" entry in [Sharing and collaboration permissions](../../permissions/feature-permissions/sharing-and-collaboration-permissions).
- For information about keyboard shortcuts that may apply to the procedures in this topic, see [Keyboard shortcuts for the Exchange admin center](../../accessibility/keyboard-shortcuts-in-admin-center).

## Use the Exchange admin center (EAC) to assign permissions

1. Sign in to Exchange admin center as an administrator.
2. Select **Public folders** &gt; **Public folders**.
3. In the list view, select the public folder that requires the permissions.
4. In the details pane, under **Delegation**, select **Edit**.
5. Select **Add members** and select the user from the list to grant send on behalf permission.
6. Select **Save**.

## Use Exchange Online PowerShell to assign permissions

The following example assigns "Send on Behalf" permissions for the mail-enabled public folder *NewPF1* to the user *Jason*.

`Set-MailPublicFolder -Identity '\\NewPF1' -GrantSendOnBehalfTo "Jason"`

The following example assigns "Send As" permissions for the mail-enabled public folder *NewPF1* to the user *Jason*.

`Add-RecipientPermission -Identity 'NewPF1' -Trustee "Jason" -AccessRights 'SendAs'`

For detailed syntax and parameter information, see the following articles:

- [Set-MailPublicFolder](/en-us/powershell/module/exchangepowershell/set-mailpublicfolder)
- [Add-RecipientPermission](/en-us/powershell/module/exchangepowershell/add-recipientpermission)

## Assign Send As permission to a mail-enabled public folder in a hybrid scenario

For Exchange Online mailboxes accessing public folders deployed at On-Premises:

1. Ensure Mail Enabled Public Folders are synced to Exchange Online:

    ```powershell
    Get-MailPublicFolder <MEPFName>
    ```

    Example:

    ```powershell
    Get-MailPublicFolder OnPremPF
    ```

    If the MEPF from On-Premises aren't showing in EXO, use the Sync-MailPublicFolders.ps1 (for Exchange Server 2010) or Sync-ModernMailPublicFolders.ps1 (For Exchange 2013/2016/2019) to sync the MEPF's first.
2. Use following command in EXO PowerShell to assign SendAs permission:

    ```powershell
    Add-RecipientPermission -Identity 'OnPremPF1' -Trustee "Richard" -AccessRights 'SendAs'
    ```
