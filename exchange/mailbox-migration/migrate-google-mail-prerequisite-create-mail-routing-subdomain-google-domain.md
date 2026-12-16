---
source: https://learn.microsoft.com/exchange/mailbox-migration/migrate-google-mail-prerequisite-create-mail-routing-subdomain-google-domain
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "QqmRlYkCBfSz2kfatRa4CBDP3jI="
last_modified: Sat, 05 Dec 2026 03:53:10 GMT
learn_updated_at: 2026-09-25T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mailbox-migration/migrate-google-mail-prerequisite-create-mail-routing-subdomain-google-domain
sha256: 96895cab303d4dd65485eac00b23b591085adcec2c3d9059ec0cfc80b46fcfc1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prerequisite Step 2 - Create a subdomain to route mail to Google Workspace

Note

This is the second of four steps required before migrating Google mail to Microsoft 365. Complete Prerequisite Step 1 - Create a subdomain in Google Workspace to route mail to Microsoft 365migrate-google-mail-prerequisite-create-mail-routing-subdomain-M365.md)

Important

As an IT administrator, you must have the "Recipient Management" role group assigned before starting the migration process. Learn more: [Permissions in Exchange Online](../permissions-exo/permissions-exo).

## Role of subdomains in mail migration

In Prerequisite Step 1, you created a subdomain to let migrated users receive mail from Google Workspace users who haven't been migrated yet.

Now, you need to create a subdomain in your Google admin console that routes mail to your Google Workspace domain. Creating this subdomain lets Google Workspace users who haven't been migrated to receive mail from users who have been migrated to Microsoft 365.

Setting up your subdomains is important because you want migrated users to exchange mail with users who haven't been migrated. The mail routing subdomain allows uninterrupted communication until you have migrated all users in your organization to Microsoft 365.

Check out our video on Google mail migration prerequisites:

## Create a subdomain in Google admin console

Sign into your Google admin console [Google Workspace Admin page](https://admin.google.com/AdminHome) with your administrator credentials.

1. Select **Add a domain** in the **Domains** section.
2. Enter a name that is a subdomain of your primary domain. A subdomain makes the domain verification process easier.

    For example: If your primary domain is "tailspintoysco.com", your subdomain can be "gws.tailspintoysco.com".
3. Select **User alias domain** and then select **ADD DOMAIN & START VERIFICATION**.
4. Select **CONTINUE** and follow the instructions to verify domain ownership. The domain verification process can take several minutes or up to 48 hours.

## Non-default mail flow rules

If your Microsoft 365 organization uses non-default mail flow rules, verify that the mail flow from Microsoft 365 to Google Workspace is working.

If your organization uses a default remote domain, you must:

- Enable automatic forwarding for the default remote domain or
- Create a new remote domain with automatic forwarding enabled for your Google Workspace routing domain. For example: "gws.tailspintoysco.com".

If automatic forwarding is disabled, mail messages are blocked when users try to automatically forward email to another domain. For more information on remote domains and automatic forwarding, see [Remote domains in Exchange Online](../mail-flow-best-practices/remote-domains/remote-domains).
