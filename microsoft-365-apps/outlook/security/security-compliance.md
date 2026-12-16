---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/security/security-compliance
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "C/tvcGk5LSAww8HZvigz5pfHgog="
last_modified: Fri, 04 Dec 2026 15:17:00 GMT
learn_updated_at: 2026-05-29T21:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/security/security-compliance
sha256: ded98af8c2f30ff7c2557f8e4a614b7825a5ce8cf1cac5bd29fcfd9830384ff6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Security and compliance in new Outlook for Windows

New Outlook supports comprehensive data security solutions to help organizations protect their information. Security features are managed and configured using Microsoft Purview. Other security features include insider risk management and privileged access management, which is designed to mitigate internal threats and ensure regulatory compliance. Together, these tools form a robust information protection strategy across Microsoft 365 services and on-premises environments.

## Sensitivity labels

In today's collaborative work environment, content moves freely across devices, apps, and services, often beyond the confines of a firewall. To ensure that this content remains secure and compliant with an organization's policies, Microsoft Purview Information Protection offers sensitivity labels. These labels help classify and protect your organization's data without compromising user productivity or collaboration.

The screenshot below shows the sensitivity label in the compose pane of a new message in new Outlook. Users can select the [sensitivity bar](/en-us/purview/sensitivity-labels-office-apps#sensitivity-bar) (1) to update the sensitivity label. Users can also apply the **Sensitivity** label from the ribbon (2) by selecting the **Options** tab, and then in the **Tags** group, select **Sensitivity**.

![Screenshot of the compose message pane with the first callout showing the sensitivity label options after selecting the Sensitivity bar. The second callout shows the ribbon location of the Sensitivity icon in the Tags group](../media/security-compliance/compose-sensitivity-label.png)

Note

IRM protection can't be applied to a message that is already signed or encrypted using S/MIME. To apply IRM protection, S/MIME signature and encryption must be removed from the message. The same applies for IRM-protected messages; users can't sign or encrypt them by using S/MIME.

For more information about Sensitivity labels, check out [Learn about sensitivity labels](/en-us/purview/sensitivity-labels).

To understand supported capabilities, see [Sensitivity label capabilities in Outlook](/en-us/purview/sensitivity-labels-versions#sensitivity-label-capabilities-in-outlook).

## Encrypt messages

Users in your organization should use encryption when they need to protect the privacy of an email message. Encrypting an email message in Outlook converts it from readable plain text to scrambled cipher text. Outlook supports two encryption options:

- **Microsoft Purview Message Encryption - Information Rights Management (IRM)** - To use Message Encryption, the sender must have Message Encryption, which is included in the Office 365 Enterprise E3 license.
- **S/MIME encryption** - Coming soon to new Outlook.

IRM protection can't be applied to a message that is already signed or encrypted using S/MIME. To apply IRM protection, S/MIME signature and encryption must be removed from the message. The same applies for IRM-protected messages; users can't sign or encrypt them by using S/MIME.

Encryption can be applied using the **Encrypt** button in the ribbon or can be configured with Labels.

![Screenshot of a new message showing encryption options under the Options tab on the ribbon](../media/security-compliance/compose-encrypt.png)

For more information related to IRM, see [Email encryption](/en-us/purview/email-encryption).

To learn more about restricting access to content by using sensitivity labels to apply encryption, see [Restrict access to content by using sensitivity labels to apply encryption](/en-us/purview/encryption-sensitivity-labels).

Note

Double Key encryption is not supported in New Outlook.

## Default labels and policies

New Outlook supports marking labels as default and other labeling policies of Microsoft Purview Information Protection:

- Sensitivity labels and a sensitivity label policy
- Client-side auto-labeling
- Service-side auto-labeling

These default configurations help you protect your emails and data in the emails.

For more information about labeling policies and how to configure them, see [Service-side auto-labeling](/en-us/purview/mip-easy-trials#service-side-auto-labeling).
