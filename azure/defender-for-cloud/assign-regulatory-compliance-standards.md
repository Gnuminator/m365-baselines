---
source: https://learn.microsoft.com/azure/defender-for-cloud/assign-regulatory-compliance-standards
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "y4ii6YOxD6rxs6QQCuBU3MqHyYY="
last_modified: Fri, 04 Dec 2026 03:05:11 GMT
learn_updated_at: 2026-08-08T07:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/defender-for-cloud/assign-regulatory-compliance-standards
sha256: 48e0a7baef564878577a0f0fbfbb783b44dec523ffd15020feeb14d86cb5e037
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Assign regulatory compliance standards in Microsoft Defender for Cloud - Microsoft Defender for Cloud

This article shows how to assign regulatory compliance standards to supported scopes in Microsoft Defender for Cloud and review the resulting compliance assessments.

In Defender for Cloud, regulatory compliance standards use Azure Policy initiatives. Defender for Cloud evaluates these standards in the Regulatory compliance dashboard.

You can assign regulatory compliance standards to specific scopes such as Azure subscriptions, Amazon Web Services (AWS) accounts, and Google Cloud Platform (GCP) projects.

Defender for Cloud continually assesses the selected scope against each standard. It then shows whether resources are compliant or noncompliant and provides remediation recommendations.

## Prerequisites

Before you assign a standard, make sure you meet the following prerequisites:

- To access compliance standards in Defender for Cloud, onboard any Defender for Cloud plan, except Defender for Servers Plan 1 or Defender for API Plan 1.
- You need `Owner` or `Policy Contributor` permissions to add a standard.

## Assign a standard

If you assign a regulatory standard but have no relevant assessed resources, the standard doesn't appear on your regulatory compliance dashboard.

1. Sign in to the [Azure portal](https://portal.azure.com/).
2. Navigate to **Microsoft Defender for Cloud** &gt; **Regulatory compliance**. For each standard, you can see the applied subscription.
3. Select **Manage compliance policies**.

    [![Screenshot of the regulatory compliance page that shows you where to select the manage compliance policy button.](media/update-regulatory-compliance-packages/manage-compliance.png)](media/update-regulatory-compliance-packages/manage-compliance.png#lightbox)
4. Select an account or management account (Azure subscription or management group, AWS account or management account, GCP project or organization) to assign the regulatory compliance standard.

    Note

    We recommend selecting the highest scope applicable to the standard so that compliance data is aggregated and tracked for all nested resources.
5. Select **Security policies**.
6. Locate the standard you want to enable and toggle the status to **On**.

    [![Screenshot showing regulatory compliance dashboard options.](media/update-regulatory-compliance-packages/turn-standard-on.png)](media/update-regulatory-compliance-packages/turn-standard-on.png#lightbox)

    If any information is needed to enable the standard, the **Set parameters** page appears for you to type in the information.

    The selected standard appears in the **Regulatory compliance** dashboard as enabled for the subscription where the standard was enabled.
