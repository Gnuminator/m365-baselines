---
source: https://learn.microsoft.com/entra/id-governance/entitlement-management-configure-insider-risk-management-approvals
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "2yJPtU5xkB+2rmXCYOiW3oqsfko="
last_modified: Tue, 08 Dec 2026 12:19:11 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-configure-insider-risk-management-approvals
sha256: 98db578685e0e332e1324c69d99f88264935dd591fedb0f4bcf17e9ee58ba9c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Insider risk management-based approvals for access package requests in Entitlement Management (Preview) - Microsoft Entra ID Governance

Making sure risky users don't gain access to sensitive resources is an important part of securing your environment. You can further secure the entitlement management request process by integrating [Microsoft Purview Insider Risk Management (IRM)](/en-us/purview/insider-risk-management-configure) signals into the access package approval workflow in Microsoft Entra ID Governance’s Entitlement Management. With risk management-based approvals, Entitlement Management automatically adds a new first approval stage when a user flagged as risky requests access to an access package. This ensures that users identified as potentially compromised or at-risk are reviewed by authorized security or compliance approvers before access requests are routed for standard approval routing. This article describes how to further secure your entitlement request process with Insider risk management.

## License requirements

Using this feature requires Microsoft Entra ID Governance or Microsoft Entra Suite licenses. To find the right license for your requirements, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals). You must also have [appropriate licensing for Microsoft Purview](/en-us/purview/insider-risk-management-configure#subscriptions-and-licensing).

## Prerequisites

To use Insider Risk Management approvals with Entitlement management, you must first [Create an Insider Risk Management policy](/en-us/purview/insider-risk-management-plan).

## How risk-based approvals work

When a user requests access to an access package through the **My Access** portal:

1. **Risk evaluation**: Entitlement Management queries Microsoft Purview Insider Risk Management for the user’s current userRiskLevel
2. **Configuration check**: If the user’s risk level matches one of the administrator-selected thresholds (for example, Moderate or Elevated), Entitlement Management automatically adds an additional risk-based approval stage before the standard approval process.
3. **Automatic approver assignment**:

    - The request is routed to users assigned the Compliance Administrator role in Microsoft Entra ID.
4. **Compliance review**: The assigned approvers review the user’s risk details and decide whether to approve or deny this stage of the request approval routing.

    - If approved, the request continues through the rest of the regular access package approval steps.
    - If denied, the request is closed, recorded in the audit logs, and no further approval routing takes place.
5. **Audit logging**: All actions (approval and denial) and outcomes are captured in [Entitlement Management logs](entitlement-management-logs-and-reporting) for reporting and compliance visibility.

## Configure Insider Risk Management-based approvals for an access package using the Microsoft Entra admin center

To configure Insider Risk Management-based approvals for an access package in the Microsoft Entra admin center, you'd do the following steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Identity Governance Administrator](../identity/role-based-access-control/permissions-reference#identity-governance-administrator).
2. Browse to **ID Governance** &gt; **Entitlement management** &gt; **Control configurations**.
3. On the control configurations screen, you're able to see the options[![Screenshot of the control configuration cards in Entitlement Management.](media/entitlement-management-configure-risk-approvals/control-configurations-cards.png)](media/entitlement-management-configure-risk-approvals/control-configurations-cards.png#lightbox)
4. On the card **Risk-based approval (Preview)**, select **View settings**.
5. On the risk-based approval page, next to **Require approval for users with insider risk level (Preview)**, select **Customize**. (See the separate article to configure [ID Protection-based approvals](entitlement-management-configure-id-protection-approvals).) ![Screenshot of the risk-based approval overview screen.](media/entitlement-management-configure-risk-approvals/risk-based-approval-overview.png)
6. You can set the insider risk level and then select **Save**.![Screenshot of the insider risk level settings in entitlement management.](media/entitlement-management-configure-risk-approvals/insider-risk-levels-settings.png)

## Reviewing a risky user's request

To review the pending request from a risky user, the approver must have the [Compliance Administrator](../identity/role-based-access-control/permissions-reference#compliance-administrator) role.

When a risky user submits a request for an access package, administrators are able to see their pending status via the requests page within the access package:

![Screenshot of a pending request for an access package by a risky user.](media/entitlement-management-configure-risk-approvals/insider-risky-user-pending-request.png)

A user set as an approver, or fallback approver, for risky users can view the request to approve or deny via the my access portal: [![Screenshot of approving a risky user from insider risk management.](media/entitlement-management-configure-risk-approvals/insider-risky-user-approvals.png)](media/entitlement-management-configure-risk-approvals/insider-risky-user-approvals.png#lightbox)

Note

Approvers have a maximum of 14 days to take action. If they don't take action within that time frame, requests are automatically denied.
