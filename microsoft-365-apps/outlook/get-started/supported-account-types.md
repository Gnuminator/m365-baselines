---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/supported-account-types
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "HcLS5+hpAtTY2okV4XczABWZFwg="
last_modified: Fri, 04 Dec 2026 04:18:05 GMT
learn_updated_at: 2025-10-30T02:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/get-started/supported-account-types
sha256: e7befa7bbe1685e25ba29f4002af747a9d892a5e12dc452102c2791d6f061505
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Supported accounts in new Outlook for Windows

When users toggle into the new Outlook for Windows from classic Outlook, they'll see their list of accounts. If supported, they can authenticate these accounts in new Outlook. Users coming from classic Outlook for Windows see supported accounts only from the primary profile. If users have secondary profiles, accounts in those profiles can be manually added to the new Outlook. Users might need to re-sign into accounts that can't be automatically authenticated via Windows Single Sign On (SSO).

## Supported account types

The new Outlook for Windows supports the following account types:

- **Microsoft 365 work and school accounts (Exchange Online)**
- **Outlook.com / Hotmail**
- **Gmail**
- **Yahoo**
- **iCloud**
- **Other accounts connecting via IMAP and POP**

[![Screenshot of the list of supported email accounts.](../media/supported-account-types/add-email-accounts.png)](../media/supported-account-types/add-email-accounts-lb.png#lightbox)

On-premises Exchange accounts aren't supported. When attempting to add an account that isn't supported, an error message is displayed: **We couldn't reach the email server. Please try again.**

Accounts associated with SKUs that don't carry licenses for Outlook client apps are also not supported. If users attempt to add those accounts, they see an error: **This account is not supported in Outlook for Windows due to the license provided by your work or school. Try to login with another account or go to [Outlook on the web](https://outlook.office.com/)**.

Shared and delegated mailboxes can be opened from the folder list. Right-click on the account name with shared mailbox permission, and select **Add shared folder or mailbox** to open. They can also be opened from **Settings &gt; Accounts &gt; Shared with me**.

## Protecting organization data

The new Outlook has added the following functionalities:

- Move or copy an item between accounts
- Add an email message or attachment that you receive in one account to an email message in another account

Users can move email messages and files between a main account and a shared mailbox, a shared folder or a Microsoft 365 group within the same organization by default.

For security reasons, the ability to move email messages and files from an enterprise account to another enterprise or personal account is disabled by default. To enable the functionality, administrators must use the [Set-OwaMailboxPolicy](/en-us/powershell/module/exchange/set-owamailboxpolicy#-itemstootheraccountsenabled) command to set the `ItemsToOtherAccountsEnabled` parameter in OwaMailboxPolicy to *$true* in both the source and destination accounts.

Important

For personal accounts the “ItemsToOtherAccountsEnabled” parameter is set to `$true` by default. This value is managed by Microsoft.

The following functionality is not supported in new Outlook:

- Reply or forward a message from a different account

When you compose a new email, if you change the 'From:' field to another mailbox, then a new Compose window opens using the newly selected account. This design is intended to prevent accidentally performing an action on the wrong account in new Outlook.

More cross-account functionalities are being planned in new Outlook. These functionalities can be managed as appropriate by organizations that want to enable adding multiple accounts but disable cross-account functionalities.

## Prevent adding personal accounts

We recommend that administrators configure the policy **Require the Primary Account to match the Windows signed-in account** through the Microsoft Intune admin center &gt; **Apps** &gt; **Policies for Microsoft 365 Apps**. If this policy is enabled, the primary SMTP address used to sign in to Windows is suggested the first time a user adds their account to new Outlook for Windows and the user can't change it. If you disable or don't configure this policy setting, users aren't restricted in their choice of Primary Account (including a personal account).

Administrators can use this setting with the PersonalAccountsEnabled parameter value set to $false on the Set-OwaMailboxPolicy to block users from adding their personal accounts to new Outlook. For more information, see [Policy management](/en-us/microsoft-365-apps/outlook/manage/policy-management#accounts-and-policies).

If the user already added their personal accounts before this policy was enabled, the personal accounts are disabled when this policy is detected.

## Policy management with multiple accounts

Admins can use Exchange PowerShell cmdlets and Cloud Policy to configure features and policies for multiple mailbox accounts in their organization. To manage app-wide settings, the designated account must be set as primary. While features like Focused Inbox and Loop are specific to each account, disabling in-product feedback for any account makes it unavailable for all accounts.

For more information, see [Policy management](/en-us/microsoft-365-apps/outlook/manage/policy-management#accounts-and-policies).
