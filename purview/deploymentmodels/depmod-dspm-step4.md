---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-dspm-step4
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4yZzlaR45Zs7uyePkTJjjyGeTW0="
last_modified: Wed, 09 Dec 2026 06:49:14 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-dspm-step4
sha256: 24a53ea8d9e6dba9c625557ef7cb97e74c644b52fe3deff44257c7996957334f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 4: Take action and investigate with Security Copilot - Deploy and use Data Security Posture Management

This guide is divided into four steps:

- [Introduction](depmod-dspm-intro)
- [Step 1: Establish foundational elements](depmod-dspm-step1)
- [Step 2: Configure access and analytics](depmod-dspm-step2)
- [Step 3: Understand data landscape and risks](depmod-dspm-step3)
- Step 4: Take action and investigate with Security Copilot (this article)

![Deploy and use Microsoft Purview Data Security Posture Management (DSPM) deployment blueprint.](media/dspmdiagram.png)

With a clear understanding of your data landscape and risks from Step 3, this step focuses on taking action. Use Data Security Posture Management (DSPM) recommendations to create policies that mitigate identified risks, and use Microsoft Security Copilot to investigate specific users and activities.

## Create DLP and Insider Risk Management policies based on DSPM recommendations

Use [DSPM recommendations](../data-security-posture-management) to create Data Loss Prevention (DLP) and Insider Risk Management policies that address identified risks. DSPM provides step-by-step guidance to create policies without leaving the DSPM page.

1. Select **Recommendations** and [choose a recommendation](../data-security-posture-management) to review.
2. Select the option to create a [DLP](../dlp-create-deploy-policy) or [Insider Risk Management](../insider-risk-management-configure) policy based on the recommendation.
3. Follow the step-by-step guidance to configure and create the policy.
4. Review the policy settings and submit.

Note

It takes a few minutes to create each policy and about 24 hours for the triggering event to take effect. You can find created policies on each solution's page (DLP or Insider Risk Management). Creating policies can generate additional recommendations that help with policy updates and tuning.

Administrators can also use the guidance to update existing policies instead of creating new policies. Recommendations are updated accordingly following administrator actions.

## Investigate users with Microsoft Security Copilot in DSPM recommendations

Use Microsoft Security Copilot within DSPM to investigate users involved in recommendations. Security Copilot provides an AI-powered investigation experience that helps you understand user activities and risks in context.

1. In a DSPM recommendation, select **Show Users Involved** to start an interaction with Security Copilot.
2. Use follow-up prompts to deep dive into the activity surrounding the recommendation.
3. Alternatively, open Security Copilot from the top of the DSPM page to investigate any action or user.

Example prompts for investigation:

- "Provide a list of events where sensitive files were shared externally."
- "List all the sensitive files that were uploaded to cloud in the last week."
- "Show me the data activities for user [UPN] in the last 30 days."

To learn more, see [Data Security Posture Management with Security Copilot](../data-security-posture-management-copilot).

## Use Promptbooks and Copilot Prompt Gallery for guided investigations

Use DSPM Promptbooks and the Copilot Prompt Gallery to run guided investigations with curated prompt sequences. These resources help administrators get started with overall investigations or find deeper insights.

- **Risky user investigation Promptbook**: A six-prompt sequence designed to aid in identifying users handling sensitive data, show their data activities, anomalies, and related alerts. Input a user principal name (UPN) and a timeframe (maximum of 30 days).
- **Sensitive data protection Promptbook**: A six-prompt sequence to identify and protect sensitive data across the organization and suggest recommended policy changes and DLP rules. Input a SIT or label, and a duration (maximum of 30 days).
- **Copilot Prompt Gallery**: Includes sample prompts to aid in investigations across five categories: alerts and policies, data at risk, potentially risky users, potentially suspicious activity, and sensitive data.

To learn more, see [Data Security Posture Management with Security Copilot - Copilot Prompt Gallery](../data-security-posture-management-copilot#copilot-prompt-gallery).

## Plan a monthly iteration cycle

After completing all four steps, establish a monthly iteration cycle to continuously improve your data security posture:

1. Review DSPM reports and trends to identify changes in your data landscape.
2. Review DSPM recommendations to understand current risk and determine next steps.
3. Create or update DLP and Insider Risk Management policies based on new recommendations.
4. Investigate flagged users and activities with Security Copilot.
5. Assess overall risks and strengthen your data security posture.

To learn more, see [Learn about Data Security Posture Management](../data-security-posture-management).

## Summary

At the end of this step, your organization has:

- Created DLP and Insider Risk Management policies from DSPM recommendations to mitigate identified risks.
- Used Security Copilot to investigate users and activities associated with recommendations.
- Used promptbooks and Copilot Prompt Gallery for guided investigations.
- Established a monthly iteration cycle to continuously improve data security posture.
