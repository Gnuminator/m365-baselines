---
source: https://learn.microsoft.com/defender-office-365/step-by-step-guides/optimize-and-correct-security-policies-with-configuration-analyzer
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zKGxxUjwGd6oo7R5u5JCxBVe65I="
last_modified: Sat, 05 Dec 2026 09:23:11 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/optimize-and-correct-security-policies-with-configuration-analyzer
sha256: f14e5565c45b9b885e7b9d754dd0484a7b6db5c08d604347e11e752c147e1b8a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Optimize and correct threat policies with configuration analyzer - Microsoft Defender for Office 365

## Overview

Configuration analyzer is a central location for managing email threat policies in your tenant. Compare your settings with Standard and Strict recommendations. You can also apply changes and review past updates that affected your security posture.

## Prerequisites

- A Microsoft 365 organization with cloud mailboxes.
- Sufficient permissions (Security Administrator role)
- 5 minutes to perform the steps below.

## Compare settings and apply recommendations

Perform the following steps to compare your settings and apply recommended changes:

1. Navigate to [Configuration analyzer in the Microsoft Defender portal](https://security.microsoft.com/configurationAnalyzer).
2. Select **Standard recommendations** or **Strict recommendations** from the top menu.
3. If your settings differ from the chosen baseline, suggested changes appear.
4. Select a recommendation to view the suggested action, affected policy, and current setting.
5. To apply it, select **Apply recommendation**, then select **OK** to confirm.
6. To edit a policy directly, select **View policy** instead. A new tab opens with the policy for the selected recommendation.

## View historical configuration changes

In **Configuration analyzer**, select **Configuration drift analysis and history** from the top menu bar.

This page shows changes made to your threat policies in the selected time range. It also shows whether each change improved or lowered your security posture.

To learn more details about Configuration Analyzer, see [Configuration analyzer](../configuration-analyzer-for-security-policies).
