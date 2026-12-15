---
source: https://learn.microsoft.com/entra/identity/monitoring-health/recommendation-insider-risk-condition
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "Ag/2ZVh/2swJg4tyIiMC+waPsNk="
last_modified: Mon, 07 Dec 2026 09:55:56 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/monitoring-health/recommendation-insider-risk-condition
sha256: c157e45eea1db7aa36a414e3371c8a1c70d006aadcad31725f4223e2a10fb069
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Protect your tenant with Insider Risk in Conditional Access - Microsoft Entra ID

[Microsoft Entra recommendations](overview-recommendations) is a feature that provides you with personalized insights and actionable guidance to align your tenant with recommended best practices.

This article covers the recommendation to protect your tenant by enabling the Insider Risk condition in Conditional Access paired with Microsoft Purview Adaptive Protection. This recommendation is called `insiderRiskPolicy` in the recommendations API in Microsoft Graph.

## Description

Adaptive protection dynamically assigns appropriate Data Loss Prevention (DLP) policies to users based on the risk levels defined and analyzed by the machine learning models in insider risk management. With this new capability, static DLP policies become adaptive based on user context. The most effective policy, such as blocking data sharing, is applied only to high-risk users while low-risk users can maintain productivity.

These risk signals, when integrated with Conditional Access policies, allow Administrators to take appropriate actions for each risk level. Configuring Conditional Access policies with insider risk allows organizations to respond effectively to changing threat landscapes.

## Value

Implementing a Conditional Access policy that blocks access to resources for high-risk internal users is of high priority due to its critical role in proactively enhancing security, mitigating insider threats, and safeguarding sensitive data in real-time.

## Action plan

1. Enable [Adaptive Protection](https://compliance.microsoft.com/insiderriskmgmt?viewid=dynamicriskprevention&amp;innerviewid=summary) in Microsoft Purview.

    - You must be a member of the Insider Risk Management or Insider Risk Management Admins role group in Microsoft Purview to configure Adaptive Protection.
    - For information, see [Roles and role groups for Microsoft Purview](/en-us/microsoft-365/security/office-365-security/scc-permissions)
2. Create a [Conditional Access policy](https://entra.microsoft.com/#view/Microsoft_AAD_ConditionalAccess/CaTemplates.ReactView/templateIds%7E/%5B%2216aaa400-bfdf-4756-a420-ad2245d4cde8%22%5D) that includes the Insider Risk condition.

    - You must be signed in as a [Conditional Access Administrator](../role-based-access-control/permissions-reference#conditional-access-administrator) to view this template.
    - For more information, see [Conditional Access conditions: Insider Risk](../conditional-access/concept-conditional-access-conditions#insider-risk).

## License requirements

Using this feature requires Microsoft Entra ID P2 licenses.
