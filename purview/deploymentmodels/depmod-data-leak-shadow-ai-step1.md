---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-data-leak-shadow-ai-step1
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gQ+skFaRKuWcGg/u+dcNK8WWahc="
last_modified: Wed, 09 Dec 2026 00:39:00 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-data-leak-shadow-ai-step1
sha256: ec8f9ed657de521498674ab7255c3783e14e7d2de5c65a99b1204a2e3256ea7c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 1: Discover AI apps - Prevent data leak to shadow AI

This guide is divided into four steps:

- [Introduction](depmod-data-leak-shadow-ai-intro)
- Step 1: Discover AI apps (this article)
- [Step 2: Block access to unsanctioned AI apps](depmod-data-leak-shadow-ai-step2)
- [Step 3: Block sensitive data going to sanctioned AI apps](depmod-data-leak-shadow-ai-step3)
- [Step 4: Govern data sent to AI apps](depmod-data-leak-shadow-ai-step4)

![Prevent data leak to shadow AI with Microsoft.](media/depmod-data-leak-shadow-ai-intro/prevent-shadow-ai-thumb.png)

The first step in preventing data leakage to shadow AI is understanding which AI apps are used across your organization, who uses them, and whether sensitive data is shared. This step focuses on discovery and monitoring before taking any blocking actions.

## Discover and monitor AI app usage with Microsoft Defender for Cloud Apps

Use [Microsoft Defender for Cloud Apps](/en-us/defender-cloud-apps/discovered-apps) to discover and monitor AI app usage across your organization. Defender for Cloud Apps provides a risk assessment for each discovered app to help you determine whether to sanction or unsanction an app.

1. [Filter the **Cloud app catalog**](/en-us/defender-cloud-apps/risk-score#the-cloud-app-catalog) by **App category** &gt; **Generative AI** to identify AI apps in use.
2. [Review the risk score](/en-us/defender-cloud-apps/risk-score) and usage details for each discovered AI app.
3. [Tag apps as **Sanctioned** or **Unsanctioned**](/en-us/defender-cloud-apps/governance-discovery) based on your organization's policy.

Tip

Use the cloud discovery dashboard to identify AI app usage trends before making sanctioning decisions. Understanding the scope of AI app usage helps you prioritize which apps to address first.

## Discover user interactions with Microsoft Purview DSPM for AI

Use Microsoft Purview Data Security Posture Management (DSPM) for AI reports and activity explorer to discover user interactions and understand if sensitive data is being sent to AI apps. Create the following policies to extend your insights for data discovery:

- **Detect when users visit AI sites**: Configure Insider Risk Management to detect when users visit AI application websites.
- **Detect sensitive info shared in AI prompts in Microsoft Edge**: Configure Microsoft Purview [Browser Data Security](../dlp-browser-dlp-learn) to detect sensitive information shared in AI prompts within Microsoft Edge.
- **Detect sensitive info pasted or uploaded to AI sites**: Configure Microsoft Purview [Endpoint Data Loss Prevention (DLP)](../endpoint-dlp-learn-about) to detect sensitive information pasted or uploaded to AI application websites.

To learn more, see [Data security posture management for AI](../ai-other-apps#dspm-and-dspm-for-ai-classic).

## Gain visibility into risky AI interactions with Microsoft Purview Insider Risk Management

Use Microsoft Purview [Insider Risk Management](../insider-risk-management) to gain visibility into risky AI interactions in the browser or over the network. Insider Risk Management helps identify users who may be engaging in high-risk activities involving AI tools, such as uploading sensitive content or interacting with unsanctioned AI services. To get started configuring policies, see [Get started with insider risk management](../insider-risk-management-configure).

## Summary

At the end of this step, your organization has:

- Visibility into which AI apps are being used across the organization.
- User interaction data flowing into DSPM for AI.
- Baseline understanding of AI-related risk through Insider Risk Management.
