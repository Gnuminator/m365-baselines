---
source: https://learn.microsoft.com/exchange/recipients-in-exchange-online/create-user-mailboxes
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "BvtEO+gjzX3WFXttMLt3WoxlkE8="
last_modified: Mon, 14 Dec 2026 16:24:35 GMT
learn_updated_at: 2026-12-14T15:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/create-user-mailboxes
sha256: bf3af119fab68e5330fd1d0e3e13b7aa6e2fcc933220fe8e7c6ff15cad86ee57
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create user mailboxes in Exchange Online

You have to use the Microsoft 365 admin center or Exchange Online PowerShell to create an Exchange Online user mailbox. **You can't create new user mailboxes using the new Exchange admin center (EAC)**. However, after Exchange Online mailboxes are created, you can manage them using the new EAC. For more information on adding users in Microsoft 365 admin center, see [Add users and assign licenses](/en-us/microsoft-365/admin/add-users/add-users).

Note

After you create a new mailbox using Exchange Online PowerShell, you have to assign it an Exchange Online license or it will be disabled when the 30-day grace period ends.

## What do you need to know before you begin?

- Estimated time to complete: 3 minutes.
- You need permissions before you can perform this procedure or procedures. To see what permissions you need, see the "Recipients" entry in the [Feature permissions in Exchange Online](../permissions-exo/feature-permissions) article.
- It's a good idea to use strong passwords that are at least eight characters long and combine uppercase and lowercase letters, numbers, and symbols.
- To learn how to use Windows PowerShell to connect to Exchange Online, see [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).
- For information about keyboard shortcuts that may apply to the procedures in this article, see [Keyboard shortcuts for the Exchange admin center](../accessibility/keyboard-shortcuts-in-admin-center).

Tip

Having problems? Ask for help in the Exchange Online forum at [Exchange Online](/en-us/answers/tags/11/office-exchange-online).

## Use the Microsoft 365 admin center to create a new mailbox

You can use the Microsoft 365 admin center to create a new user account. When you assign the user account a license for Exchange Online, a mailbox is automatically created for the user. To create new user accounts in the Microsoft 365 admin center, see [Add users individually or in bulk](/en-us/microsoft-365/admin/add-users/add-users).

## Use Exchange Online PowerShell to create a new mailbox

This example creates an Exchange Online mailbox and user account for Holly Holt. You're prompted to enter the password. The optional parameter *ResetPasswordOnNextLogon* requires the user to reset their password the first time they sign in to Microsoft 365 or Office 365.

```PowerShell
New-Mailbox -Alias hollyh -Name hollyh -FirstName Holly -LastName Holt -DisplayName "Holly Holt" -MicrosoftOnlineServicesID hollyh@corp.contoso.com -Password (Read-Host "Enter password" -AsSecureString) -ResetPasswordOnNextLogon $true
```

After you create a mailbox by running the previous command, a user account is also created. You have to activate this user account by assigning a license. To assign a license in the Microsoft 365 admin center, see [Add users individually or in bulk](/en-us/microsoft-365/admin/add-users/add-users).

Note

Creation of a new Exchange Online mailbox requires a propagation time of at least 24 hours.
