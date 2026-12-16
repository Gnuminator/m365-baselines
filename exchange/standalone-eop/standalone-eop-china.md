---
source: https://learn.microsoft.com/exchange/standalone-eop/standalone-eop-china
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "QN4PGfF7JcfzSkCd7dMSuBuzgzw="
last_modified: Thu, 10 Dec 2026 01:12:12 GMT
learn_updated_at: 2026-12-09T12:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/standalone-eop/standalone-eop-china
sha256: 23a879d6347cc4fced3aec6b4a135df0964201ae8b1f8fdb39d0cf5666ecc921
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Built-in security add-on for on-premises mailboxes in China

Note

This article applies only to Office 365 operated by 21Vianet in China.

If some or all of your mailboxes are in an on-premises email organization in China, you can use the Built-in security add-on for on-premises mailboxes as described in this article.

## What do you need to know before you begin?

To configure connectors, your account needs to be a member of one of the following roles:

- Global Administrator.
- Exchange Company Administrator (the Organization Management role group).

For information about how Office 365 permissions relate to Exchange permissions, see [Assigning admin roles in Office 365 operated by 21Vianet](/en-us/microsoft-365/admin/add-users/assign-admin-roles?preserve-view=true&amp;view=o365-21vianet).

Important

Microsoft recommends that you use roles with the fewest permissions. Using lower permissioned accounts helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

## Step 1: Use the Microsoft 365 admin center to add and verify your domain

1. In the Microsoft 365 admin center, go to **Setup** to add your domain to the service.
2. Follow the steps in the portal to add the applicable DNS records to your DNS-hosting provider to verify domain ownership.

Tip

[Add your domain and users to Office 365 operated by 21Vianet](/en-us/microsoft-365/admin/setup/add-domain?preserve-view=true&amp;view=o365-21vianet) and [Create DNS records for Office 365 when you manage your DNS records](/en-us/microsoft-365/admin/services-in-china/create-dns-records-when-you-manage-your-dns-records?preserve-view=true&amp;view=o365-21vianet) are helpful references as you add your domain to the service and configure DNS.

### Step 2: Add recipients and configure the domain type

Before configuring your mail to flow to and from Office 365, we recommend adding your recipients to the service. There are different ways to add recipients as described in [Manage mail users in Exchange Online](/en-us/exchange/recipients-in-exchange-online/manage-mail-users).

Also, if you want Directory Based Edge Blocking (DBEB) to enforce recipient verification, you need to set your domain type to Authoritative. For more information about DBEB, see [Use Directory Based Edge Blocking to Reject Messages Sent to Invalid Recipients](/en-us/exchange/mail-flow-best-practices/use-directory-based-edge-blocking).

## Step 3: Use the EAC to set up mail flow

Use the Exchange admin center (EAC) to create connectors to enable mail flow between Office 365 and your on-premises mail servers. For detailed instructions, see [Configure mail flow using connectors in Office 365](/en-us/Exchange/mail-flow-best-practices/use-connectors-to-configure-mail-flow/use-connectors-to-configure-mail-flow).

To verify mail flow between Office 365 and your on-premises environment, see [Test mail flow by validating your Microsoft 365 connectors](/en-us/exchange/mail-flow-best-practices/test-mail-flow).

## Step 4: Allow inbound port 25 SMTP access

1. After you configure connectors, wait 72 hours to allow propagation of your DNS record updates.
2. Restrict inbound TCP port 25 (SMTP) traffic on your firewall to accept mail only from the Office 365 datacenters, specifically from the IP addresses listed at [Managing Microsoft 365 endpoints](/en-us/microsoft-365/enterprise/managing-office-365-endpoints). This action protects your on-premises environment by limiting the scope of inbound messages you can receive.
3. Update any email server settings that control the IP addresses allowed to connect for mail relay.

Tip

Configure settings on the SMTP server with a connection time out of 60 seconds. This setting is acceptable for most situations, allowing for some delay in the case of a message sent with a large attachment, for instance.

## Step 5: Ensure that spam is routed to each user's Junk Email folder

To ensure that spam (junk) email identified by cloud email protection is routed correctly to Junk Email folders in on-premises mailboxes, you need to configure three Exchange mail flow rules (also known as transport rules) in your on-premises Exchange organization. For instructions, see [Deliver cloud-detected spam to the Junk Email folder in on-premises mailboxes](configure-eop-spam-protection-hybrid).

If you don't want messages delivered to the Junk Email folder, you can choose a different action by editing your anti-spam policies. For more information, see [Configure anti-spam policies in cloud organizations](/en-us/defender-office-365/anti-spam-policies-configure).

## Step 6: Point your MX record to Office 365

Follow the domain configuration steps to update the MX record for your domain, so inbound email from the internet flows through Office 365. Be sure to point your MX record directly to Office 365, not to a non-Microsoft filtering service first. For more information, you can again reference [Create DNS records for Office 365](/en-us/microsoft-365/admin/get-help-with-domains/create-dns-records-at-any-dns-hosting-provider?preserve-view=true&amp;view=o365-21vianet).

To test mail flow, see [Test mail flow by validating your Office 365 connectors](/en-us/exchange/mail-flow-best-practices/test-mail-flow).

At this point, you verified service delivery for a properly configured Outbound on-premises connector, and you verified that your MX record is pointing to Microsoft 365. You can now choose to run the following tests to further verify that an email can be successfully delivered by the service to your on-premises environment:

- Open the Microsoft Remote Connectivity Analyzer at https://testconnectivity.microsoft.com and select the **Inbound SMTP Email** test.
- Send an email message from any web-based email account to a mail recipient in your organization whose domain matches the domain you added to the service. Confirm delivery of the message to the on-premises mailbox using Microsoft Outlook or another email client.
- If you want to run an outbound email test, you can send an email message from a user in your organization to a web-based email account and confirm that the message is received.

## Less common: A hybrid setup with on-premises mailboxes and cloud mailbox

If you have on-premises Exchange mailboxes and one or more cloud mailboxes in Exchange Online, you have a *hybrid deployment*. In a hybrid deployment, features such as free/busy calendar sharing and mail routing work together in your on-premises and cloud environments. You might have a hybrid setup while you transition all mailboxes to Exchange Online. Cloud protection features in hybrid deployments with both on-premises Exchange and Exchange Online mailboxes are set up differently than the Built-in security add-on for on-premises mailboxes.

You might choose a hybrid scenario to take advantage of cloud-based email for most of your employees. You can do this hybrid scenario while also hosting some mailboxes on-premises; for example, for your legal department.

A hybrid setup can be complex, but it has many benefits. To learn more about setting up hybrid scenarios with Exchange, see [Exchange Server hybrid deployments](/en-us/exchange/exchange-hybrid).
