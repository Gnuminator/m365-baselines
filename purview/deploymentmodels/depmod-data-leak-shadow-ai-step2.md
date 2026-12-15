---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-data-leak-shadow-ai-step2
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3/C+WpIgRwVScooLrM+naD0id1w="
last_modified: Wed, 09 Dec 2026 06:49:13 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-data-leak-shadow-ai-step2
sha256: db1116ffde37f4819e5f546863014ea0ab8c9aee1af826b6820d21c54fd4cd24
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 2: Block access to unsanctioned AI apps - Prevent data leak to shadow AI

This guide is divided into four steps:

- [Introduction](depmod-data-leak-shadow-ai-intro)
- [Step 1: Discover AI apps](depmod-data-leak-shadow-ai-step1)
- Step 2: Block access to unsanctioned AI apps (this article)
- [Step 3: Block sensitive data going to sanctioned AI apps](depmod-data-leak-shadow-ai-step3)
- [Step 4: Govern data sent to AI apps](depmod-data-leak-shadow-ai-step4)

![Prevent data leak to shadow AI with Microsoft.](media/depmod-data-leak-shadow-ai-intro/prevent-shadow-ai-thumb.png)

After discovering AI app usage in your organization, the next step is to block access to apps that your organization didn't sanction. This step uses Microsoft Defender for Cloud Apps, Microsoft Entra, and Microsoft Intune to enforce access restrictions at the organizational, user, and device levels.

## Block access for the organization with Microsoft Defender for Cloud Apps

Use [Microsoft Defender for Cloud Apps](/en-us/defender-cloud-apps/governance-discovery) to block access to unsanctioned AI apps for the entire organization. After you identify and tag AI apps as unsanctioned in Step 1, you can enforce blocking policies.

1. [Select the AI apps](/en-us/defender-cloud-apps/governance-discovery) you identified as unsanctioned in the **Cloud app catalog**.
2. Select **Unsanction** to [mark the apps as blocked](/en-us/defender-cloud-apps/governance-discovery).
3. Verify that the block action is propagated to your network controls.

Important

Blocking unsanctioned apps at the organizational level prevents all users from accessing these apps through managed network connections. Users can still access these apps through unmanaged devices or personal networks, which is addressed later in this step.

## Restrict specific users and groups with Microsoft Entra

While Defender for Cloud Apps provides organization-wide blocking, you might need more granular control over AI app access. Use Microsoft Entra Internet Access to allow limited access to certain AI apps while restricting specific users and groups from accessing unsanctioned AI apps.

You can also combine Microsoft Entra with Microsoft Purview Insider Risk Management to block elevated-risk users from accessing AI apps. By using Adaptive Protection with Conditional Access policies, users identified as high risk by Insider Risk Management are automatically restricted from accessing AI applications.

To learn more, see:

- [What is Microsoft Entra Internet Access?](/en-us/entra/global-secure-access/concept-internet-access)
- [Help dynamically mitigate risks with Adaptive Protection](../insider-risk-management-adaptive-protection)

## Block installation of unsanctioned AI apps on devices with Microsoft Intune

Use Microsoft Intune to block the installation of unsanctioned AI apps on managed devices. This approach addresses the scenario where users attempt to install AI applications directly on their devices rather than accessing them through a browser.

To learn more, see [Blocking and removing apps on Intune managed devices](https://techcommunity.microsoft.com/blog/intunecustomersuccess/blocking-and-removing-apps-on-intune-managed-devices-windows-iosipados-android-a/4383156).

## Summary

At the end of this step, your organization has:

- Organization-wide blocking of unsanctioned AI apps through Microsoft Defender for Cloud Apps.
- Granular user and group-level access restrictions through Microsoft Entra Internet Access.
- Elevated-risk users automatically blocked from AI app access through Adaptive Protection and Conditional Access.
- Device-level controls preventing installation of unsanctioned AI apps through Microsoft Intune.
