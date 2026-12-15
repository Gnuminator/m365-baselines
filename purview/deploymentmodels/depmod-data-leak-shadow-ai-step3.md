---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-data-leak-shadow-ai-step3
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "PWygeRgpSsa24hyZceblpmKqLVs="
last_modified: Wed, 09 Dec 2026 00:08:48 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-data-leak-shadow-ai-step3
sha256: 674e80111c26250ba5a595c44d84091d1faed71f6dc0444521eb142d2e47f656
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 3: Block sensitive data going to sanctioned AI apps - Prevent data leak to shadow AI

This guide is divided into four steps:

- [Introduction](depmod-data-leak-shadow-ai-intro)
- [Step 1: Discover AI apps](depmod-data-leak-shadow-ai-step1)
- [Step 2: Block access to unsanctioned AI apps](depmod-data-leak-shadow-ai-step2)
- Step 3: Block sensitive data going to sanctioned AI apps (this article)
- [Step 4: Govern data sent to AI apps](depmod-data-leak-shadow-ai-step4)

![Prevent data leak to shadow AI with Microsoft.](media/depmod-data-leak-shadow-ai-intro/prevent-shadow-ai-thumb.png)

Even when you sanction AI apps for use in your organization, you still need to prevent sensitive data from being shared with those apps. This step focuses on using Microsoft Purview capabilities to protect sensitive information from being pasted, uploaded, or sent to sanctioned AI applications.

## Label content with sensitivity labels

Use Microsoft Purview [sensitivity labels](../sensitivity-labels) to classify and protect content. Other AI apps can't decrypt content that's encrypted by Microsoft Purview, which provides a foundational layer of protection against data leakage through AI applications.

When you label content with encryption, even if a user attempts to paste or upload the content to an AI app, the AI app can't process the encrypted content. This protection makes sensitivity labeling with encryption one of the most effective protections against data leakage to shadow AI.

To learn more about deploying sensitivity labels, see the [Secure by default with Microsoft Purview](depmod-secure-by-default-intro) deployment model.

## Block pasting and uploading of sensitive info with Endpoint DLP

Use Microsoft Purview [Endpoint Data Loss Prevention (DLP)](../endpoint-dlp-learn-about) to block pasting and uploading of sensitive information to AI apps. Endpoint DLP monitors user activities on managed devices and can prevent sensitive data from being shared through copy/paste operations or file uploads to AI application websites.

1. [Create a DLP policy](../dlp-create-deploy-policy) with **Devices** as the location.
2. Set conditions to detect content containing sensitive information types or sensitivity labels.
3. Set actions to block paste to browser, upload to cloud services, or copy to clipboard for AI application websites.
4. Run in simulation mode first to understand the impact on users.

Tip

Review the DLP activity explorer to identify false positives and fine-tune your policy conditions.

## Block sensitive info in AI prompts in Microsoft Edge

Use Microsoft Purview DLP or collection policies for Microsoft Edge to block sensitive information in text prompts being sent to consumer AI applications, including ChatGPT (consumer), Microsoft Copilot (consumer version), DeepSeek, and Google Gemini.

Browser Data Security in Microsoft Edge enables DLP policies to inspect text that users type or paste into AI application prompts in real time, blocking the submission of sensitive content before it leaves the browser.

To learn more, see [Learn about Browser Data Security](../dlp-browser-dlp-learn).

## Detect sensitive data shared through non-Microsoft browsers and apps

Use Microsoft Purview Network Data Security policies to detect sensitive data shared with cloud apps through non-Microsoft browsers, apps, APIs, add-ins, and more. Network Data Security extends DLP protection beyond Microsoft Edge to cover all network-level traffic, helping you detect data leakage through alternative pathways.

To learn more, see [Learn about Network Data Security](../dlp-network-data-security-learn).

## Monitor and protect Microsoft 365 Copilot use with Microsoft Defender for Cloud Apps

Use Microsoft Defender for Cloud Apps to monitor and protect Microsoft 365 Copilot use by detecting and responding to suspicious interactions. Defender for Cloud Apps provides visibility into how Copilot is being used and can alert administrators to potentially risky interactions.

To learn more, see [Investigate and remediate threats in Microsoft Defender for Cloud Apps](/en-us/defender-cloud-apps/investigate).

## Summary

At the end of this step, your organization has:

- Sensitivity labels applied to protect content with encryption, preventing AI apps from processing labeled data.
- Endpoint DLP policies blocking paste and upload of sensitive information to AI app websites.
- Browser Data Security policies in Microsoft Edge blocking sensitive prompts to consumer AI apps.
- Network Data Security policies detecting sensitive data shared through non-Microsoft browsers and apps.
- Defender for Cloud Apps monitoring Microsoft 365 Copilot interactions for suspicious activity.
