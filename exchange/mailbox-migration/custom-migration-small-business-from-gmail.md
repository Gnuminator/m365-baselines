---
source: https://learn.microsoft.com/exchange/mailbox-migration/custom-migration-small-business-from-gmail
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "RsQKZcsNEYLoefqvNf9twR0Vhnc="
last_modified: Sat, 05 Dec 2026 03:53:08 GMT
learn_updated_at: 2026-07-28T15:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mailbox-migration/custom-migration-small-business-from-gmail
sha256: f0338b66a8dd1d841799040eab06b55d2db8c90e11badace8ca24bacd9a9768e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Simplified Gmail Migration (SGM) for Small and Medium Businesses

Note

This feature isn't available worldwide. We're waiting for Google verification of the Google Marketplace app **Microsoft 365 Mail Migration**. The estimated time for worldwide launch is late October 2024.

## Introduction

Microsoft offers first-party solutions for migration of Google Workspace (**GWS**) email into Microsoft 365 Exchange Online (**EXO**). This solution was called *Classic Gmail Migration* (**CGM**) and was available for tenants in the Exchange Admin Center (**EAC**) from 2018 and Microsoft 365 Admin Center (**MAC**) from mid-2023. However, this solution is extensive in setup and solutions and is aimed at tenant admins who are IT professionals. The Microsoft 365 Exchange Online migration team is enhancing the CGM capabilities to additionally focus on admins at small and medium-sized businesses in the early stages of performing Exchange administration work. It's called *Simplified Gmail Migration* (**SGM**), and is only available in MAC. This document explains the features of this SGM solution, which makes migration from GWS mail to EXO a seamless experience.

Note

You (tenant admin) can experience this new SGM solution only if your total mailbox count on GWS source side is **&lt;=1000**. If your total mailbox count on source side is &gt; 1000, the solution routes you to CGM.

## Simplified Gmail Migration (SGM)

With SGM in MAC, a tenant admin looking to migrate from GWS are routed to an experience where the migration of all workloads – GWS Mail to EXO, GWS Drive to OneDrive and Sharepoint (**ODSP**), and so on, is centralized. The tenant admin can kick off Mail/Exchange migrations or Drive/ODSP from this centralized /consolidated dashboard.

When you (the tenant admin) begin the mail migration from the consolidated GWS dashboard in MAC, you see these steps:

1. Log in to Google using migration admin credentials.
2. Using your Google credentials, SGM reads information on the number of mailboxes for the tenant on the Google side. If the total mailbox count is &lt;=1000, you're guided to the SGM flow. If your total mailbox count is &gt;1000, you're guided to the CGM flow. The following steps are only applicable for the SGM flow.
3. Install a Google marketplace app custom built for GWS mail migrations, called "Microsoft 365 Mail Migration". See the details of the app [at this link](google-marketplace-app-migration).
4. The app performa the set-up tasks required in the Google Admin console (as opposed to CGM, where most of it was done manually).
5. When completed, the app directs you back to the MAC.
6. You need to confirm your Google credentials again to make sure access and permissions are in order.
7. Now you can see the results of the source scan showing a list of mailboxes and their sizes.
8. At this point, you can choose mailboxes (one, many, or all) to migrate from GWS to EXO.
9. Now you see two different workflows – one to migrate regular sized mailboxes, and other to migrate large mailboxes (&gt;80 GB).
10. In each of the workflows, can select the:
    - duration of data (all or from a date range).
    - type of data (mail, calendar, contacts, rules, permissions, delegates).
    - labels/folders you want to migrate.
11. Once the migration of all mailboxes is done, mark the completion of migration by choosing the option **Complete Migration** in the experience. This option is available to you only when the migration of all mailboxes is done.
12. Now you're asked to change your DNS entries in your DNS registrar to direct all new emails to EXO.
13. You're also asked to confirm that your DNS registrar entries are changed.
14. View your migrated data in Outlook.

Important

Since the DNS entry change propagation can take anywhere between a minute to 72 hours depending on your DNS registrar, the SGM solution keeps syncing new emails landing in GWS for 72 hours following your confirmation of DNS change.
