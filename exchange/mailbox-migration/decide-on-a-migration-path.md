---
source: https://learn.microsoft.com/exchange/mailbox-migration/decide-on-a-migration-path
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Bok9HW8xbNWPCJH/ZcBNnxnISZY="
last_modified: Fri, 11 Dec 2026 17:09:02 GMT
learn_updated_at: 2026-12-11T15:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mailbox-migration/decide-on-a-migration-path
sha256: 52340024a215b515885cc4df0f16e4eb2bb3f05015363838f57d05192851ce27
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Decide on a migration path in Exchange Online

Deciding on the best migration path of your users' email to Microsoft 365 or Office 365 can be difficult. This article gives guidance based on your current email system and other factors, such as how quickly you want to migrate to Microsoft 365 or Office 365. Your migration performance varies based on your network, mailbox size, migration speed, and so on.

Important

This topic is intended for administrators. If you want to migrate email for a single account, see [Migrate email and contacts to Microsoft 365 or Office 365](/en-us/microsoft-365/admin/setup/migrate-email-and-contacts-admin) instead.

## How do I decide which method to use?

Before you start an email migration, review the [limits](/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits) and [Migration performance and best practices](office-365-migration-best-practices) for Exchange Online to make sure you get the performance and behavior you expect after migration.

You can migrate mailboxes from an [Exchange Server](decide-on-a-migration-path#BK_Exchange) or [from another email system](decide-on-a-migration-path#BK_Other). The content in the following sections is organized by email system, and the linked topics help you decide on the best method based on number of mailboxes and your time and mailbox size constraints.

## Your existing system is an Exchange Server

For migrations from an existing on-premises Exchange Server environment, you can migrate all email, calendar items, tasks and contacts from user mailboxes to Office 365. The available methods are [cutover](cutover-migration-to-office-365), [staged](perform-a-staged-migration/perform-a-staged-migration), and [Exchange Hybrid](../mail-migration-jump) migrations. Cutover, staged, and Exchange hybrid migrations can migrate email, contacts, calendar items, and tasks. However, some mailbox settings and features might not be migrated, depending on the migration method. For example, staged migrations don't migrate Out of Office messages. You can also use the Internet Message Access Protocol ([IMAP](migrating-imap-mailboxes/migrating-imap-mailboxes)) migration from Exchange servers, and if your Exchange server is older than Exchange 2003, IMAP migration is your only option. IMAP migration copies over only email data.

Important

Staged and Exchange Hybrid migrations require that you also set up directory synchronization. For more information, see [Microsoft 365 or Office 365 integration with on-premises environments](/en-us/office365/enterprise/office-365-integration).

For migration recommendations, expand one of the following sections based on your source system:

## Exchange 2003 or Exchange 2007

If your source system is Exchange 2003 or Exchange 2007, consider the following options.

Note

Even though cutover migration supports moving up to 2000 mailboxes, due to length of time it takes to create and migrate 2000 users, it is more reasonable to migrate 150 users or less.

| Number of mailboxes | How quickly do you want to migrate? | Use |
| --- | --- | --- |
| Fewer than 150 | Over a weekend or a few days. | [Cutover](cutover-migration-to-office-365) For an overview, see [What you need to know about a cutover email migration to Microsoft 365 or Office 365](what-to-know-about-a-cutover-migration). |
| Fewer than 150 | Slowly, by migrating a few users at a time. | [Staged](perform-a-staged-migration/perform-a-staged-migration) For an overview, see [What you need to know about a staged email migration](what-to-know-about-a-staged-migration). |
| Over 150 | Over a weekend or a few days. | [Staged](perform-a-staged-migration/perform-a-staged-migration) If you have more than 150 mailboxes , the best method is to use staged migration where you can migrate a limited number of users at a time. This is because cutover migration performance suffers when you try to migrate more than 150 mailboxes. |
| Over 150 | Slowly, by migrating a few users at a time. | [Staged](perform-a-staged-migration/perform-a-staged-migration) |

If the mailboxes you're migrating contain a large amount of data, you can also use the [Import service](/en-us/purview/importing-pst-files-to-office-365) to import PST files to Microsoft 365 or Office 365. You can use the Microsoft 365 or Office 365 Import Service to either ship the files or to import them across the network.

If you have a large number of mailboxes (5,000+), you might want to hire a partner to help you migrate your email data.

You can search for partners on the [Microsoft solution providers](https://www.microsoft.com/solution-providers/) page.

## Exchange 2010, 2013 or 2016, 2019, or Exchange Server Subscription Edition (SE)

For Exchange Server 2019 and Exchange Server SE, consider an [Exchange hybrid migration to Exchange Online](/en-us/exchange/exchange-hybrid). Review the hybrid deployment prerequisites and supported configurations before selecting a migration method.

If your source system is Exchange 2010, Exchange 2013, or Exchange Server 2016, consider the following options.

Note

Even though cutover migration support moving up to 2000 mailboxes, due to length of time it takes to create and migrate 2000 users, it is more reasonable to migrate 150 users or less.

| Number of mailboxes | How quickly do you want to migrate? | Use |
| --- | --- | --- |
| Fewer than 150 | Over a weekend or a few days. | [Cutover](cutover-migration-to-office-365) or [Express migration](use-minimal-hybrid-to-quickly-migrate). |
| Fewer than 150 | Slowly, by migrating a few users at a time. | [Exchange Hybrid](../mail-migration-jump) |
| Over 150 | Over a weekend or a few days. | [Exchange Hybrid](../mail-migration-jump) If you have more than 150 mailboxes, the best method is to use an Exchange hybrid migration where you can migrate a limited number of users at a time. This is because cutover migration performance suffers when you try to migrate more than 150 mailboxes. |
| Over 150 | Slowly, by migrating a few users at a time. | [Exchange Hybrid](../mail-migration-jump) |

If the mailboxes you're migrating contain a large amount of data, you can also use the [Import service](/en-us/purview/importing-pst-files-to-office-365) to import PST files to Microsoft 365 or Office 365. You can use the Import Service to either ship the files or to import them across the network.

If you have a large number of mailboxes (5,000+), you might want to hire a partner to help you migrate your email data.

You can search for partners on the [Microsoft solution providers](https://www.microsoft.com/solution-providers/) page.

## Exchange Server 2000 or earlier versions

For earlier versions of Exchange server, you must use [IMAP migration](migrating-imap-mailboxes/migrate-other-types-of-imap-mailboxes).

## Other email systems

For email systems that support IMAP, you can use [IMAP migration](migrating-imap-mailboxes/migrating-imap-mailboxes) to transfer email messages to Exchange Online. IMAP migration doesn't migrate contacts, calendar items, or tasks.

For Google Workspace, consider the dedicated Google Workspace migration method in the Exchange admin center. This method supports migration of email, rules, calendars, and contacts, and Microsoft recommends the automated batch migration method.

Depending on your source system, see one of the following:

- [Migrate Google Workspace (formerly G Suite) mailboxes to Microsoft 365 or Office 365](migrating-imap-mailboxes/migrate-g-suite-mailboxes)
- [Migrate other types of IMAP mailboxes to Microsoft 365 or Office 365](migrating-imap-mailboxes/migrate-other-types-of-imap-mailboxes)

    This topic includes the instructions for the migration CSV files for Exchange, Mirapoint, Dovecot, and Courier IMAP.
- [IMAP migration in the Microsoft 365 admin center](migrating-imap-mailboxes/imap-migration-in-the-admin-center)

If the mailboxes you're migrating contain a large amount of data, you can also use the [Import service](/en-us/purview/importing-pst-files-to-office-365) to import PST files to Microsoft 365 or Office 365. You can use the Import Service to either ship the files or to import them across the network.

You can also hire a partner to help you migrate your email data. You can search for partners on the [Microsoft solution providers](https://www.microsoft.com/solution-providers/) page.

## Leave us a comment

Were these instructions helpful? If so, let us know at the bottom of this topic. If they weren't, and you're still having trouble deciding on a migration strategy, tell us what source email system you want to migrate from, and we'll use your feedback to improve our content.
