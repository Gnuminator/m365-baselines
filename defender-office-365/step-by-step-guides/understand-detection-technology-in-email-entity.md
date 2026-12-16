---
source: https://learn.microsoft.com/defender-office-365/step-by-step-guides/understand-detection-technology-in-email-entity
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pjcmO1D+wA2fhmlzbdqgMsq+FtA="
last_modified: Sat, 05 Dec 2026 09:05:32 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/understand-detection-technology-in-email-entity
sha256: 764d89e37e6e6549f03546fb6e37e7147dc315093bb99ecc7ab5e3901348a3ab
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand detection technology within the email entity page in Microsoft Defender for Office 365 - Microsoft Defender for Office 365

If a threat is detected on the Microsoft Defender for Office 365 [*email entity page in Microsoft Defender for Office 365*](../mdo-email-entity-page), threat information displays on the left-hand flyout. The threat-information flyout also shows you the **detection technology** that produced the threat verdict.

This article helps you **understand the different detection technologies**, how the detection technologies work, and how to avoid any false alarms. It also includes an Admin Submissions video.

## Detection technology details table

To resolve false positives like the ones listed in the following table, you should always start with an **admin submission**, which also prompts you to add an entry into the Tenant Allow/Block List. This entry adds a temporary override signal to the filters that determined the message was *malicious*, while filters are updated (if that's appropriate). See the following articles for more information on admin submissions and the Tenant Allow/Block List.

- [Submissions: Report good email to Microsoft](../submissions-admin)
- [Tenant Allow/Block List](../tenant-allow-block-list-about)

| The Detection technology | How it reaches a verdict | Notes |
| --- | --- | --- |
| Advanced filter | Machine learning models to detect phishing and spam. |  |
| Antimalware protection | Detection from signature based anti-malware. |  |
| Bulk | Detection for advertising/marketing and similar message types with their relative bulk complaint levels (BCL). | [Step-by-Step guide on how to tune bulk thresholds](tune-bulk-mail-filtering-walkthrough) |
| Campaign | Messages identified and grouped as part of a malware or phishing campaign. | [Campaigns in Microsoft Defender for Office 365](track-and-respond-to-emerging-threats-with-campaigns) |
| Domain reputation | The message was sent from a domain that was identified as spam or phishing domain, based on internal or external signals. |  |
| File detonation | Safe Attachments detected a malicious attachment during detonation within a sandbox. |  |
| File detonation reputation | File attachments previously detected by Safe Attachments during detonation. |  |
| File reputation | The message contains a file that was previously identified as malicious by other sources. |  |
| Fingerprint matching | The message resembles a previously detected malicious or spam message. |  |
| General filter | Phishing or spam signals based on analyst heuristics. |  |
| Impersonation brand | Sender impersonation of well-known brands. |  |
| Impersonation domain | Impersonation of sender domains that you own or specified for protection in anti-phishing policies. | [Impersonation insight overview](../anti-phishing-mdo-impersonation-insight) |
| Impersonation user | Impersonation of protected senders that you specified in anti-phishing policies. | [Impersonation insight overview](../anti-phishing-mdo-impersonation-insight) |
| IP reputation | The message was sent from an IP that was identified as potentially malicious. |  |
| LLM content analysis | Analysis by Microsoft's purpose-built large language models to detect harmful email. |  |
| Mail bombing | A distributed denial of service (DDoS) attack that typically subscribes recipients to a large number of legitimate newsletters and services. The resulting volume of incoming email within minutes intends to overwhelm the recipient's mailbox and email security systems, and acts as a precursor to malware, ransomware, or data exfiltration. |  |
| Mailbox intelligence impersonation | Sender detected as impersonating an address in the user's personal sender map. | [Mailbox intelligence impersonation protection](../anti-phishing-policies-about) |
| Mixed analysis detection | Multiple filters contributed to the verdict for this message. |  |
| Prompt injection protection | Detection of prompt injection instructions hidden in inbound email that target an AI assistant. | [Prompt injection protection in Microsoft Defender for Office 365](prompt-injection-protection-defender-for-office-365) |
| Spoof DMARC | The message failed DMARC authentication. | [Set up DMARC to validate the From address domain for cloud senders](../email-authentication-dmarc-configure) |
| Spoof external domain | Spoof intelligence detected email spoofing of a domain that is external to your organization. |  |
| Spoof intra-org | Spoof intelligence detected email spoofing of a user or domain that is internal to your organization. |  |
| URL detonation | Safe Links detected a malicious URL in the message during detonation within a sandbox. |  |
| URL detonation reputation | URLs previously detected by Safe Links during detonation. |  |
| URL malicious reputation | The message contains a URL that was previously identified as malicious or spam by other sources. |  |

## Watch a video on submitting messages to Microsoft to learn more

Watch the Admin Submissions video for an overview of how to submit messages to Microsoft.
