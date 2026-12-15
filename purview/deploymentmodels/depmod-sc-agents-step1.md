---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-sc-agents-step1
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "R0a+g7HY9uECcUv5LzM05VdAThM="
last_modified: Wed, 09 Dec 2026 06:49:15 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-sc-agents-step1
sha256: 00689ef4b844bd4eaa39653d244ef5008fe9928c5129ef531fc64dc41f5c7d85
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 1: Discover risks and identify gaps - Secure and govern Microsoft 365 Copilot agents

This guide is divided into four steps:

- [Introduction](depmod-sc-agents-deployment)
- Step 1: Discover risks and identify gaps (this article)
- [Step 2: Protect sensitive info in grounding data](depmod-sc-agents-step2)
- [Step 3: Protect interactions](depmod-sc-agents-step3)
- [Step 4: Govern interactions](depmod-sc-agents-step4)

![Secure and govern Microsoft 365 Copilot agents deployment blueprint.](media/depmod-sc-agents-deployment/screenshot-2025-08-26-130022.png)

Before securing and governing Microsoft 365 Copilot agents, first understand your current risk posture. This step focuses on turning on auditing, discovering oversharing risks, identifying where sensitive information resides, and understanding gaps in regulatory compliance.

## Turn on Microsoft Purview Audit

[Turn on Microsoft Purview Audit](../audit-log-enable-disable) to log all activity related to grounding data and AI app and agent interactions. Audit logs provide the foundation for visibility into how agents access and use organizational data.

1. [Verify that auditing is enabled](../audit-log-enable-disable). If it's not, select **Start recording user and admin activity**.
2. Wait up to 60 minutes for auditing to activate.

Note

Audit logging is typically enabled by default. Confirming it's active ensures no gap in visibility into agent interactions.

To learn more, see [Get started with auditing solutions](../audit-get-started).

## Discover oversharing risks with Microsoft Purview data risk assessments

Discover potential oversharing in SharePoint and OneDrive with Microsoft Purview data risk assessments. Data risk assessments help you identify content that might be overshared and accessible to Microsoft 365 Copilot agents, so you can take corrective action before deploying agents broadly.

To learn more, see [Data Security Posture Management (DSPM) for AI](../dspm-for-ai).

## Discover sensitive info in Microsoft Dataverse with Unified Catalog

Use Microsoft Purview Data Governance's Unified Catalog to discover where sensitive information resides in Microsoft Dataverse. Since agents can use Dataverse as a knowledge source, understanding what sensitive data exists in Dataverse is critical to preventing unintended data exposure through agent responses.

To learn more, see [Connect to and manage Microsoft Dataverse in Microsoft Purview](../register-scan-dataverse).

## Discover risky AI activities with Microsoft Purview DSPM for AI

Use Microsoft Purview Data Security Posture Management (DSPM) for AI's Apps and Agents report to discover risky AI activities across your organization. This report provides visibility into how AI apps and agents are used, including potentially risky interactions.

To learn more, see [Data Security Posture Management (DSPM) for AI](../dspm-for-ai).

## Identify and address gaps in meeting AI regulations with Microsoft Purview Compliance Manager

Use Microsoft Purview Compliance Manager to identify and address gaps in meeting AI regulations. Compliance Manager provides assessments and recommended improvement actions to help your organization meet regulatory requirements related to AI governance.

To learn more, see [Microsoft Purview Compliance Manager](../compliance-manager).

## Summary

At the end of this step, your organization has:

- Enabled audit logging to capture all agent interactions with grounding data.
- Gained visibility into oversharing risks in SharePoint and OneDrive through data risk assessments.
- Developed an understanding of where sensitive information resides in Microsoft Dataverse.
- Obtained insight into risky AI activities through DSPM for AI reports.
- Identified gaps in AI regulatory compliance through Compliance Manager.
