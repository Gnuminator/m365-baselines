---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-data-leak-shadow-ai-intro
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "EStZAkjkKEcn7NEHSdn5HpNatuc="
last_modified: Wed, 09 Dec 2026 00:29:39 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-data-leak-shadow-ai-intro
sha256: df73ad2f031db5e62faafef1474096c451d05eba3c4844414415126bd7a0bee3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prevent data leak to shadow AI

Shadow AI refers to the use of artificial intelligence (AI) tools, especially generative AI, by users without the knowledge, approval, or governance of their organization's IT or security teams. Shadow AI presents a significant challenge for organizations because unregulated use of AI tools can undermine security protocols, even when these tools enhance productivity.

If you don't address shadow AI risks, they can lead to:

- Data leak of sensitive information
- Noncompliance with regulations
- Reputational harm

By addressing these risks, organizations can ensure they adopt AI securely. Organizations need to establish clear guidelines and governance frameworks to manage the adoption of AI technologies effectively. By doing so, you can harness the benefits of AI while mitigating the associated risks.

In this deployment model, we provide a recommended approach to prevent data leak to shadow AI by using Microsoft Purview, Microsoft Defender for Cloud Apps, Microsoft Entra, and Microsoft Intune.

## About this guide

This guide includes the following articles:

- Introduction (this article)
- [Step 1: Discover AI apps](depmod-data-leak-shadow-ai-step1)
- [Step 2: Block access to unsanctioned AI apps](depmod-data-leak-shadow-ai-step2)
- [Step 3: Block sensitive data going to sanctioned AI apps](depmod-data-leak-shadow-ai-step3)
- [Step 4: Govern data sent to AI apps](depmod-data-leak-shadow-ai-step4)

These articles cover:

- An overview of what shadow AI is and its risks.
- A recommended, staged approach to protect your organization from shadow AI.
- Detailed guidance for using Microsoft Defender for Cloud Apps, Microsoft Entra, Microsoft Intune, and Microsoft Purview to prevent data leakage to shadow AI.

## Before you begin

This guide is for administrators with knowledge of Microsoft Purview Data Loss Prevention (DLP), Microsoft Defender for Cloud Apps, Microsoft Entra, and Microsoft Intune. If you're new to these solutions, refer to these articles to learn more:

- [Learn about data loss prevention](../dlp-learn-about-dlp)
- [What is Microsoft Defender for Cloud Apps?](/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
- [What is Microsoft Entra Internet Access?](/en-us/entra/global-secure-access/concept-internet-access)
- [Microsoft Intune overview](/en-us/intune/intune-service/fundamentals/what-is-intune)

## Licensing and subscriptions

See the Microsoft 365 guidance for security and compliance for details on the subscriptions that support the features you're deploying from this guide:

- Microsoft Purview Data Loss Prevention
- Microsoft Defender for Cloud Apps
- Microsoft Entra Internet Access
- Microsoft Intune

For information on licensing, see [Microsoft 365, Office 365, Enterprise Mobility + Security, and Windows 11 Subscriptions for Enterprises](https://aka.ms/M365EnterprisePlans).

## Deployment overview

The deployment model breaks the approach into four steps:

| Step | Description | Outcome |
| --- | --- | --- |
| [Step 1: Discover AI apps](depmod-data-leak-shadow-ai-step1) | Discover and monitor AI app usage across your organization. | Unknown AI app usage is discovered. |
| [Step 2: Block access to unsanctioned AI apps](depmod-data-leak-shadow-ai-step2) | Block organizational and user-level access to unsanctioned AI apps. | Unsanctioned AI apps are blocked. |
| [Step 3: Block sensitive data going to sanctioned AI apps](depmod-data-leak-shadow-ai-step3) | Prevent sensitive data from being shared with sanctioned AI apps. | Sensitive data isn't sent to sanctioned AI apps. |
| [Step 4: Govern data sent to AI apps](depmod-data-leak-shadow-ai-step4) | Govern, audit, retain, and investigate AI interactions. | Prompts sent to AI apps are retained for future investigations. |

## Microsoft Purview deployment blueprint

![Prevent data leak to shadow AI with Microsoft.](media/depmod-data-leak-shadow-ai-intro/prevent-shadow-ai-thumb.png)
