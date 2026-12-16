---
source: https://learn.microsoft.com/exchange/mailbox-migration/perform-g-suite-migration
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "zVTZ7/YNGWOdVivZCYfohJjqNLc="
last_modified: Fri, 11 Dec 2026 15:42:12 GMT
learn_updated_at: 2026-12-11T15:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mailbox-migration/perform-g-suite-migration
sha256: 2dad49d8e51e773d222ed0db109aa49e634d7e624c1bd9ffa194e6d8961739b8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Perform a Google Workspace migration to Microsoft 365 or Office 365

You can migrate the following functionalities from Google Workspace to Microsoft 365 or Office 365:

- Mail & Rules
- Calendar
- Contacts

You can migrate batches of users from Google Workspace to Microsoft 365 or Office 365, allowing a migration project to be done in stages. This migration requires that you provision all of your users who will be migrated as mail-enabled users outside of the migration process. You must specify a list of users to migrate for each batch.

All procedures in this article assume that your Microsoft 365 or Office 365 domain is verified and that your TXT records have been set up. For more information, see [Set up your domain (host-specific instructions)](/en-us/microsoft-365/admin/get-help-with-domains/set-up-your-domain-host-specific-instructions).

Note

Google Workspace migration is not currently available for Office 365 US Government GCC High or DoD.

## Select your method of migration

You can migrate from Google Workspace using any of the following methods:

- [Automated - through the Exchange admin center](automated-migration-neweac)
- [Manual - through the Exchange admin center](manual-gspace-migration-overview)
- [PowerShell](perform-gspace-migration-powershell)

## Migration limitations

Important

Microsoft's data migration tool is currently unaware of tools enforcing messaging records management (MRM) or archival policies. Because of this, any messages that are deleted or moved to archive by these policies will result in the migration process flagging these items as "missing". The result is perceived data loss rather than actual data loss, which makes it much harder to identify actual data loss during any content verification checks.

Therefore, Microsoft strongly recommends disabling all MRM and archival policies before attempting any data migration to mailboxes.

Note

The largest single email message that can be migrated is based on the transport configuration for your tenant. The default limit is 35 MB. To increase this limit, see [Office 365 now supports larger email messages](https://www.microsoft.com/en-us/microsoft-365/blog/2015/04/15/office-365-now-supports-larger-email-messages-up-to-150-mb/).

Tip

To migrate Google Workspace mailboxes larger than 100 GB to Exchange Online primary and archive mailboxes, see [Migrate large mailboxes from Google or other IMAP sources to Microsoft 365 Exchange](automated-large-mailbox-migration-from-imap-sources).

Throughput limitations for contacts and calendars completely depend on the quota restrictions for your tenant's service account on the Google Workspace side.

Other migration limitations are described in the following table:

| Data type | Limitations |
| --- | --- |
| Mail | Vacation settings, Automatic reply settings |
| Meeting rooms | Room bookings won't be migrated |
| Calendar | Shared calendars and event colors won't be migrated |
| Contacts | A maximum of three email addresses per contact are migrated over |
| Contacts | Gmail tags, contact URLs, and custom tags won't be migrated |

Tip

Rules will be migrated and remain turned off by default. We advise users to verify the rules on Outlook before enabling them.

If you will be [starting your migration batch with Exchange Online Powershell](perform-gspace-migration-powershell), use the `-ExcludeFolders` parameter to prevent certain folders from being migrated. This reduces the amount of data in your migration, and the size of a user's new Exchange Online mailbox. You can identify folders you don't want to migrate by name, and you can also identify Gmail labels that apply to multiple messages in order to exclude those messages from the migration. For more information on using `-ExcludeFolders`, see [New-MigrationBatch](/en-us/powershell/module/exchangepowershell/new-migrationbatch).

To skip the migration of Gmail filters, use the `-SkipRules` parameter to prevent the migration of Outlook rules. For more information on using `-SkipRules`, see [New-MigrationBatch](/en-us/powershell/module/exchangepowershell/new-migrationbatch).

## Prerequisites

Ensure you complete the following prerequisites before initiating either manual or automated Google Workspace migration:

1. Ensure you have been assigned a project creator role and you're signed into Google Workspace with the project creator credentials.
2. Ensure you complete the following procedures before initiating the migration process:
    1. Create a subdomain for mail routing to Microsoft 365 or Office 365
    2. Create a subdomain for mail routing to your Google Workspace domain
    3. Provision users in Microsoft 365 or Office 365

For detailed information on these steps, see [Google Workspace migration prerequisites](google-workspace-migration-prerequisites).
