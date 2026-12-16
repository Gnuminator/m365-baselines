---
source: https://learn.microsoft.com/purview/ome-advanced-message-encryption
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "prxQ3sKITtHeZyzZ1Ep5jPKvhhE="
last_modified: Wed, 09 Dec 2026 01:07:04 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/ome-advanced-message-encryption
sha256: 17625bcc667d833b85d23d580eb5c532cd515880e2a4d2b92b2bed9c5b940e31
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Advanced Message Encryption

>
> *[Microsoft Purview service description](/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description)*

Advanced Message Encryption helps customers meet compliance obligations that require more flexible controls over external recipients and their access to encrypted emails. With Advanced Message Encryption in Office 365, you can control sensitive emails shared outside the organization with automatic policies and track those activities through the encrypted message portal access logs. You configure these policies to identify sensitive information types such as PII, Financial, or Health IDs, or you can use keywords to enhance protection. Once you've configured the policies, you pair policies with custom branded email templates and then add an expiration date for extra control of emails that fit the policy. Also, admins can further control encrypted emails accessed externally through a secure web portal by revoking access to the mail at any time.

You can only revoke and set an expiration date for emails sent to external recipients.

## Get started with Microsoft Purview Advanced Message Encryption

The following articles describe how you set up and use Advanced Message Encryption.

If you do not have Office 365 Message Encryption set up already, see [Set up new Office 365 Message Encryption capabilities](set-up-new-message-encryption-capabilities).

With Advanced Message Encryption, you're not limited to a single branding template. Instead, you can create and use multiple branding templates. Adding custom branding also lets you enable tracking a revocation of encrypted messages. For information, see [Add your organization's brand to your encrypted messages](add-your-organization-brand-to-encrypted-messages). When you use custom branding, external recipients receive a notification email that contains a link to the OME portal. The mail flow rule determines which branding template the notification email and OME Portal use. This way, your secure content isn't sent outside your organization.

You can only revoke messages and apply expiration dates to messages that users receive through the portal. In other words, email that has a custom branding template applied. For more information and an example, see the guidance in [Ensure all external recipients use the encrypted message portal to read encrypted mail](manage-office-365-message-encryption#ensure-all-external-recipients-use-the-encrypted-message-portal-to-read-encrypted-mail).

[Set an expiration date for email encrypted by Microsoft Purview Advanced Message Encryption](ome-advanced-expiration). Control sensitive emails shared outside the organization with automatic policies that enhance protection by expiring access through a secure web portal to encrypted emails.

[Revoke email encrypted by Microsoft Purview Advanced Message Encryption](revoke-ome-encrypted-mail). Control sensitive emails shared outside the organization and enhance protection by revoking access through a secure web portal to encrypted emails.

[Encrypted message portal activity log by Microsoft Purview Advanced Message Encryption](audit-log-encrypted-messages). Monitor sensitive emails shared outside the organization in the encrypted message portal.
