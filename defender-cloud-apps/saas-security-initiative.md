---
source: https://learn.microsoft.com/defender-cloud-apps/saas-security-initiative
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+HybJOU8KHcGacLwI3OfqivEGQc="
last_modified: Mon, 14 Dec 2026 13:38:08 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/saas-security-initiative
sha256: e13fa5380919f21b32f25ef52ac77745949e76f302c71137e72959884853b57e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# SaaS Security Initiative in Microsoft Defender XDR - Microsoft Defender for Cloud Apps

This article shows you how to view and prioritize SaaS security recommendations in Microsoft Defender XDR by using the SaaS Security Initiative. Before you start, make sure you meet the prerequisites.

## Overview of the SaaS Security Initiative

The SaaS Security Initiative is the main hub for SaaS security posture management (SSPM). It gives you a central place to manage software as a service (SaaS) security best practices.

The initiative groups best-practice tips into 12 metrics. You can use these metrics to rank and act on security tasks. Focus on the metrics with the most impact to improve your SaaS security posture.

## How to use the SaaS Security Initiative

Watch the following video for an overview of how to use the SaaS Security Initiative.

## Prerequisites

Before you view these recommendations, make sure you meet these requirements:

- Your organization must have Microsoft Defender for Cloud Apps licenses.
- The app you want to check must be connected to Defender for Cloud Apps. To learn how to connect apps and which connectors provide security tips, see [Connect apps to get visibility and control with Microsoft Defender for Cloud Apps](enable-instant-visibility-protection-and-governance-actions-for-your-apps).

## View SaaS Security Initiative recommendations

To view SaaS Security Initiative recommendations, perform the following steps:

1. In the Defender portal, go to **Exposure Management** and select **Initiatives**.
2. Select the **SaaS Security** initiative, and then select **Open Initiative Page**.

The page that appears lists the 12 metrics that categorize hundreds of best-practice recommendations.

[![Screenshot of the SaaS Security Initiative home page.](media/saas-securty-initiative/screenshot-of-the-saas-security-initiative-home-page.png)](media/saas-securty-initiative/screenshot-of-the-saas-security-initiative-home-page.png#lightbox)

Start with the metrics that have the highest **Impact on Initiative Score** level. This score combines the **Weight** of each item with the share of **Non-Compliant** items.

To track progress, set a **target score** for your security posture. Use this target as a benchmark to measure gains over time.

For example, to review tips for privileged access in SaaS apps, select **Missing Best Practices to Secure Privileged Access in SaaS Apps**. Then select any **Non-Compliant** item to see the fix steps.

## Related resources for SaaS Security Initiative

Use these resources to understand and build on the initiative results:

- Each metric lists its linked app connectors. Enable more connectors to get broader coverage. To see tips for a specific app, go to the **Security recommendations** tab and filter by that app.
- To learn more about Microsoft Security Exposure Management initiatives, see [Review security initiatives](/en-us/security-exposure-management/initiatives).
