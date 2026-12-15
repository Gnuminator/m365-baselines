---
source: https://learn.microsoft.com/compliance/anz/pspf-tls-encryption
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hY+C04n65GWK3CM3qef/Qq8AsL0="
last_modified: Sat, 05 Dec 2026 08:23:00 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/pspf-tls-encryption
sha256: 54d3121458937d60754d5d542090f3500e39e2e97ec7a4fb9039f22d5750c15d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Requiring TLS encryption for sensitive email transmission for the Australian Government - PSPF

This article provides guidance for Australian Government organizations on the use of Transport Layer Security (TLS) to help protect security classified information. Its purpose is to help government organizations to understand their encryption requirements and how Microsoft 365 can be configured to meet them. Guidance in this article has been written to best align with requirements outlined in the [Protective Security Policy Framework (PSPF)](https://www.protectivesecurity.gov.au/pspf-annual-release) and the [Information Security Manual (ISM)](https://www.cyber.gov.au/ism).

Transport Layer Security (TLS) is a type of encryption that, within this context, is used to protect email during transmission. TLS is applied at the *mail server* and applies to all email *sent from the server*, rather than at the user or client level. For more information on TLS in Microsoft 365, see [how Exchange Online uses TLS to secure email connections.](/en-us/microsoft-365/compliance/exchange-online-uses-tls-to-secure-email-connections).

TLS is opportunistic, which means that Exchange Online always tries to encrypt connections with the most secure version of TLS first, then works its way down the list of [TLS ciphers](/en-us/purview/technical-reference-details-about-encryption) until it finds one that both sender and recipient agree on. Opportunistic TLS ensures that messages are encrypted to highest level possible for the email transmission.

By default, Exchange Online has TLS opportunistic enabled, which meets the following Information Security Manual (ISM) requirement:

| Requirement | Detail |
| --- | --- |
| ISM-0572 (March 2025) | Opportunistic TLS encryption is enabled on email servers that make incoming or outgoing email connections over public network infrastructure. |

Opportunistic TLS configuration is also discussed in [ASD's Blueprint for Secure Cloud](https://blueprint.asd.gov.au/design/shared-services/exchange-online/transport-security/).

## Risk of unencrypted email

A disadvantage of the opportunistic nature of TLS is that it isn't mandatory. If a receiving email server doesn't have TLS enabled, then email can be sent without TLS encryption, resulting in higher likelihood of the plain-text content being intercepted and interpreted. This isn't a product flaw, but rather a symptom of the evolution of email security. Mandating TLS encryption for all email transmission is likely to result in lost or blocked email for the small percentage of email services that aren't yet TLS capable.

In order to help assess the risk of optional TLS encryption, email administrators should regularly review the Exchange online outbound message report, which will provide a summary of the percentage of emails being sent with and without TLS encryption. For more information, see [messages reports in Exchange Online.](/en-us/exchange/monitoring/mail-flow-reports/mfr-inbound-messages-and-outbound-messages-reports).

Keeping email encryption optional for sensitive or security classified information increases the risk of information loss. We should consider this risk along with transmission requirements from section 9.3 of the [Protective Security Policy Framework (PSPF)](https://www.protectivesecurity.gov.au/):

| Classification | Requirements |
| --- | --- |
| PROTECTED | Use PROTECTED (or higher) network, otherwise encryption required. |
| OFFICIAL: Sensitive | Use OFFICIAL: Sensitive (or higher) network. Encrypt if transferred over public network infrastructure or through unsecured spaces. |
| OFFICIAL | Encryption recommended, particularly for information communicated over public network infrastructure. |

Government organizations should consider methods for mitigating risks associated with opportunistic TLS. Strategies can include:

- The use of a **forced TLS approach** for all outgoing mail. This ensures TLS encryption regardless of applied sensitivity label or item content, but at potential cost of nondelivery for some items. For more information on this approach, see [How to set up forced TLS for Exchange Online in Office 365](/en-us/purview/exchange-online-uses-tls-to-secure-email-connections#how-to-set-up-forced-tls-for-exchange-online-in-office-365).
- The use of a set of **partner connectors that require TLS** for communication between a predefined list of organizations. This method secures communications between fixed organizations but won't provide mandatory TLS encryption when information is sent to recipients outside of the list of organizations. For more information on this approach, see [Set up connectors for secure mail flow with a partner organization in Exchange Online](/en-us/purview/exchange-online-uses-tls-to-secure-email-connections#how-to-set-up-forced-tls-for-exchange-online-in-office-365).
- The use of an **Exchange Online transport configurations requiring TLS for security classified email**. This approach can complement a set of partner connectors to ensure that all security classified items are transmitted in alignment with PSPF encryption requirements.

For many Government organizations, particularly the service based agencies, the bulk of their information falls into the OFFICIAL category and utilizing a forced TLS approach for this volume of email might have significant impacts on business with individuals and organizations who don't have TLS. A risk based approach, tempered to the business need is recommended, and for many organizations this is likely to impede use of the forced TLS approach. A more palatable approach is likely to include use of both partner connectors and transport-based configurations.

[ASD's blueprint for secure cloud](https://blueprint.asd.gov.au/) includes information on transport rule configuration to [require TLS for OFFICIAL: Sensitive or PROTECTED email](https://blueprint.asd.gov.au/configuration/exchange-online/mail-flow/rules/). This configuration is explored in some further details in the following section.

## Mandating TLS for security classified email

An Exchange online mail flow rule can be created to require TLS encryption for emails with certain sensitivity labels applied. To achieve this, we'll first need to identify items with the relevant labels applied.

When sensitivity labels are applied to an email, there's a set of metadata that is placed in the email's headers. The header containing label information is named `msip_labels` and includes a label Globally Unique Identifiers (GUIDs), which corresponds with the label applied to the item.

In order to obtain all label GUIDs for an environment, [security, and compliance PowerShell](/en-us/powershell/exchange/office-365-scc/connect-to-scc-powershell/connect-to-scc-powershell) can be used. To view an environment's labels and associated GUIDs, use:

```powershell
Get-label | select displayname,guid
```

GUIDs of interest are those for any OFFICIAL: Sensitive and PROTECTED labels, including sublabels.

Note

Label GUIDs are specific to a single Microsoft 365 tenant only. Two tenants with the same label naming won't share the same GUID.

Once obtained, label names and GUIDs should be recorded so you can use them for Exchange mail flow rule configuration.

For generic guidance on the creation of mail flow rules, see [Manage mail flow rules in Exchange Online](/en-us/exchange/security-and-compliance/mail-flow-rules/manage-mail-flow-rules).

Administrators need to use the [Exchange Online Admin Center](https://admin.exchange.microsoft.com) to create mail flow rules that look for the `msip_labels` header. A single mail flow rule can be used to check for multiple label GUIDs. Ensure you include `Enabled=True` after the label GUID when creating the rule. The following example checks for the six variations of PROTECTED labels (including Information Management Markers and Caveats) within an environment.

Mail flow rule action should be set to *modify the message security*, **Require TLS encryption.**

The following example checks for label GUIDs of six variations of a PROTECTED label and requires TLS encryption for transmission of any email with the labels applied.

### Example mail flow rule for requiring TLS

This mail flow rule is intended to prevent security classified or sensitive email from being transmitted over the internet without TLS encryption.

| Rule Name | Apply this rule if | Do the following |
| --- | --- | --- |
| Require TLS for PROTECTED email | Apply this rule if the recipient is internal/external:  - *Outside the organization* **AND** The message headers… *Include any of these words:* *Header:* `msip_labels` *Words:* - `PROTECTED GUID`- `PROTECTED Personal Privacy GUID`- `PROTECTED Legal Privilege GUID`- `PROTECTED Legislative Secrecy GUID`- `PROTECTED CABINET GUID`- `PROTECTED NATIONAL CABINET GUID` | - Modify the message security - Require TLS encryption |

Note

Before implementing such rules, also consider your strategy for monitoring rule impact and actioning items that are delayed or blocked due to the receiving organization not supporting TLS.
