---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-dspm-step3
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bxkjsh3eKstM8xUQLzwVf3Bv8iw="
last_modified: Wed, 09 Dec 2026 06:49:14 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-dspm-step3
sha256: 45e4f0b252eae10e863b2e606fdb8616facbc5c9c7eb7c384bb7da3d68955978
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 3: Understand data landscape and risks - Deploy and use Data Security Posture Management

This guide is divided into four steps:

- [Introduction](depmod-dspm-intro)
- [Step 1: Establish foundational elements](depmod-dspm-step1)
- [Step 2: Configure access and analytics](depmod-dspm-step2)
- Step 3: Understand data landscape and risks (this article)
- [Step 4: Take action and investigate with Security Copilot](depmod-dspm-step4)

![Deploy and use Microsoft Purview Data Security Posture Management (DSPM) deployment blueprint.](media/dspmdiagram.png)

After the initial Data Security Posture Management (DSPM) scan finishes, you can start reviewing insights to understand your data landscape and identify risks. This step covers the three main areas of DSPM: reports, trends, and recommendations.

## Review DSPM analytics reports

Use [DSPM analytics reports](../data-security-posture-management) to understand where sensitive data exists and how users interact with it. Each report provides options for filtering, reviewing, evaluating, and exporting insights.

DSPM analytics reports focus on two main areas:

- **Unprotected sensitive assets across data sources**: This report is similar to content explorer but covers the entire data estate. It provides insights on what isn't protected by Data Loss Prevention (DLP) and/or what isn't labeled with access control. The report shows the location of the files and their associated classifiers.
- **Users performing top risk-related activities on unprotected sensitive assets**: This report is associated with Insider Risk Management and flags based on Insider Risk Management identifiers such as departing users and high-risk users. It also includes activities based on classifiers not included in DLP.

1. Select [**Reports**](../data-security-posture-management) to view the analytics reports.
2. Review the **Unprotected sensitive assets** report to identify gaps in data protection.
3. Review the **Users performing top risk-related activities** report to identify high-risk user behaviors.

## Monitor DSPM trends

Use DSPM trends on the Overview page to track and understand historical activity around sensitive data and users. Trends highlight changes over time and help you measure the effectiveness of your data security posture.

DSPM tracks the following trends:

- **Sensitive assets labeled (automatically and manually)**: The percentage of assets per week that had sensitivity labels applied.
- **Sensitive assets protected by at least one DLP policy**: The percentage of sensitive assets in your organization protected by one or more DLP policies.
- **Potentially risky users**: The number of users per week who were assigned insider risk severity levels (low, medium, high).

To learn more, see [Learn about Data Security Posture Management](../data-security-posture-management).

## Review DSPM recommendations

Use DSPM recommendations to understand your current risk posture and determine next steps. Recommendations are generated from the processed data, current state of unprotected sensitive assets, and user activities that put these assets at risk.

DSPM recommendations:

- Enable organizations to act quickly by creating DLP and Insider Risk Management policies that mitigate data security risks.
- Identify gaps in existing DLP and Insider Risk Management policies.
- Automatically update, including removing recommendations older than 30 days.

Tip

Review DSPM recommendations at least every 30 days to understand current risk and determine next steps. Recommendations are refreshed regularly and reflect the latest state of your data estate.

To learn more, see [Learn about Data Security Posture Management](../data-security-posture-management).

## Summary

At the end of this step, your organization has:

- Reviewed analytics reports to understand unprotected sensitive assets and risky user activities.
- Monitored trends to track changes in data security posture over time.
- Reviewed DSPM recommendations to understand current risk and identify next steps.
