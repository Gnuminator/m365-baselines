---
source: https://learn.microsoft.com/exchange/mail-flow-best-practices/manage-mailboxes-using-microsoft-365-or-office-365
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "sb/OuEowNbMJxO95X6uOgbOUV+0="
last_modified: Wed, 09 Dec 2026 22:12:56 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/manage-mailboxes-using-microsoft-365-or-office-365
sha256: 1195b2f0c9e6eae9fbf2cdacdca1eed11fb2547471b628bd7e54c79959aaa4bc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage all mailboxes and mail flow using Microsoft 365 or Office 365

**Summary**: How to use hosted mail flow with Microsoft 365 or Office 365.

For most organizations, we recommend using hosted mail flow because it's the simplest configuration, in which Microsoft 365 or Office 365 manages all mailboxes and filtering. This simple configuration makes it easy to set up and manage mail flow.

## Manage all mailboxes and mail flow using Microsoft 365 or Office 365 (recommended)

### Hosted mail flow scenarios

- I'm a new Microsoft 365 or Office 365 customer, and all my users' mailboxes are in Microsoft 365 or Office 365. I want to use all filtering solutions that Office 365 offers.
- I'm a new Microsoft 365 or Office 365 customer. I have an existing email service, but I plan to immediately move all existing mailboxes to the cloud. I want to use all filtering solutions that Microsoft 365 and Office 365 offer.

For this scenario, your organization's mail flow setup looks like the following diagram:

![Mail flow diagram showing mail going from the internet to Microsoft 365 or Office 365, and from Microsoft 365 or Office 365 to the internet.](../exchangeonline/media/96ec9aca-fa95-4307-a992-479a1ed65e5c.png)

#### Best practices for hosted mail flow scenarios

To set up hosted mail flow, we recommend using the Microsoft 365 setup wizard. To get to the Microsoft 365 setup wizard, go to **Setup** in the Microsoft 365 admin center.

![interface of Microsoft 365 Admin center.](../exchangeonline/media/ms-365-admin-center.png)

The Microsoft 365 setup wizard walks you through the following steps.

1. Add your custom domains in Microsoft 365 or Office 365. To prove that you own the domains, follow the instructions in [Add a domain to Microsoft 365](/en-us/microsoft-365/admin/setup/add-domain).
2. [Create user mailboxes in Exchange Online](../recipients-in-exchange-online/create-user-mailboxes) or [move all users' mailboxes to Microsoft 365 or Office 365](../mailbox-migration/mailbox-migration).
3. Update the DNS records for the domains that you added in step 1. (Not sure how to do this task? Follow the instructions on [this page](/en-us/microsoft-365/admin/get-help-with-domains/create-dns-records-at-any-dns-hosting-provider).)

    The following DNS records control mail flow:

    - **MX record** - Point your MX record to Microsoft 365 or Office 365 in the following format: &lt;domainKey&gt;.mail.protection.outlook.com.

    For example, the domain contoso.com should have the MX record contoso-com.mail.protection.outlook.com.

    - **SPF record** - This record is a special TXT record in DNS that identifies a service as a valid sender for a particular domain. Because Microsoft 365 and Office 365 are sending all your messages, list only Microsoft 365 or Office 365 as a valid sender for your domain. To do that, add an SPF record for your domain in the following format:

    ```text
    v=spf1 include:spf.protection.outlook.com -all
    ```

For a full list of setup instructions, check out [Set up Microsoft 365 for business](/en-us/microsoft-365/admin/setup/setup) or [Deploy Office 365 Enterprise for your organization](/en-us/office365/enterprise/setup-overview-for-enterprises).
