---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/profiles-and-accounts/remove-automapping-for-shared-mailbox
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "s96bfDWEvlHwjyvZ9xPgQBlR2XM="
last_modified: Fri, 04 Dec 2026 15:44:31 GMT
learn_updated_at: 2025-05-07T19:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/profiles-and-accounts/remove-automapping-for-shared-mailbox
sha256: 9c8e00562ed56cc59f84cdec5bd1e95037a56f54636ba3b083474841cc97d353
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remove automapping for a shared mailbox

This article discusses how to remove automapping for shared mailboxes in Microsoft Outlook for Microsoft 365.

In Microsoft Outlook, Autodiscover automatically maps to any mailbox for which a user has full access permissions. Autodiscover automatically loads all mailboxes for which the user has full access permissions in the following scenarios:

- An admin grants full access permissions for a user to access another user's mailbox.
- The user has full access permissions to a shared mailbox.

If the user has full access permission to many mailboxes, automapping might cause performance issues when Outlook starts. For example, in some organizations, admins have full access to all user mailboxes in their organization. If this is the case, Outlook tries to open all mailboxes in the organization.

## Procedure

To disable automapping on a mailbox, use Exchange Online PowerShell to remove the user's full access permissions from the mailbox, and then add the user's full access permissions back to the mailbox, but with automapping disabled.

1. [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).
2. To remove the user's full access permission from the mailbox, run the following command:

    ```powershell
    Remove-MailboxPermission -Identity <MailboxIdentity> -User <UserIdentity> -AccessRights FullAccess
    ```

    - *MailboxIdentity* is the name, alias, or email address of the mailbox where the permissions are being removed from.
    - *UserIdentity* is the name, alias, or email address of the mailbox user who's losing the permissions on the mailbox.

    This example removes full access permissions from Kathleen Reiter's mailbox for the admin account.

    ```powershell
    Remove-MailboxPermission -Identity kathleenr@contoso.onmicrosoft.com -User admin@contoso.onmicrosoft.com -AccessRights FullAccess
    ```

    Note

    After you run this command, you receive a confirmation prompt to continue. To prevent the confirmation prompt, add `-Confirm:$false` to the end of the command.
3. To grant full access permissions back to the user on the mailbox with automapping disabled, run the following command:

    ```powershell
    Add-MailboxPermission -Identity <MailboxIdentity> -User <UserIdentity> -AccessRights FullAccess -AutoMapping $false
    ```

    - *MailboxIdentity* specifies the name, alias, or email address of the mailbox where the permissions are being added.
    - *UserIdentity* specifies the name, alias, or email address of the mailbox user who's getting the permissions on the mailbox.

    This example adds the full access permissions to Kathleen Reiter's mailbox with automapping disabled for the admin account.

    ```powershell
    Add-MailboxPermission -Identity kathleenr@contoso.onmicrosoft.com -User admin@contoso.onmicrosoft.com -AccessRights FullAccess -AutoMapping $false
    ```

    After you run this command, the following output is displayed:

    ```output
    Identity          User                               AccessRights    IsInherited    Deny
    --------          ----                               -----------     -----------    ----
    KathleenR         <DCServer>\<AdminSAMAccountName>   {FullAccess}    False          False
    ```
4. Repeat the previous steps for every mailbox where the user has full access permission and you want to disable automapping for the mailbox.

For more information, see [Disable Outlook auto-mapping with full access mailboxes](/en-us/previous-versions/office/exchange-server-2010/hh529943%28v=exchg.141%29).
