---
source: https://learn.microsoft.com/entra/identity/conditional-access/policy-risk-based-user
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "niQHxutM4Gl+nE//+kpClu52ihU="
last_modified: Sat, 05 Dec 2026 09:53:18 GMT
learn_updated_at: 2026-11-17T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-risk-based-user
sha256: be602b70ca6e97f17474fccf82c0094bfa7493a5ff97d2d496e93771e1f686bd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Require remediation for risky users - Microsoft Entra ID

## Overview

Organizations with Microsoft Entra ID P2 licenses can create Conditional Access policies incorporating [Microsoft Entra ID Protection user risk detections](../../id-protection/concept-identity-protection-risks). This policy enables end users to self-remediate and unblock themselves, increasing their productivity while reducing incidents sent to your help desk or security operations teams.

## User exclusions

Conditional Access policies are powerful tools. We recommend excluding the following accounts from your policies:

- **Emergency access** or **break-glass** accounts to prevent lockout due to policy misconfiguration. In the unlikely scenario where all administrators are locked out, your emergency access administrative account can be used to sign in and recover access.
    - More information can be found in the article, [Manage emergency access accounts in Microsoft Entra ID](../role-based-access-control/security-emergency-access).
- **Service accounts** and **Service principals**, such as the Microsoft Entra Connect Sync Account. Service accounts are noninteractive accounts that aren't tied to any specific user. They're typically used by backend services to allow programmatic access to applications, but they're also used to sign in to systems for administrative purposes. Calls made by service principals aren't blocked by Conditional Access policies scoped to users. Use Conditional Access for workload identities to define policies that target service principals.
    - If your organization uses these accounts in scripts or code, replace them with [managed identities](../managed-identities-azure-resources/overview).

## Template deployment

Organizations can deploy this policy by following the steps outlined below or by using the [Conditional Access templates](concept-conditional-access-policy-common).

## Require risk remediation

This risk remediation policy covers both password-based and passwordless users.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Conditional Access Administrator](../role-based-access-control/permissions-reference#conditional-access-administrator).
2. Browse to **Entra ID** &gt; **Conditional Access**.
3. Select **New policy**.
4. Give your policy a name. We recommend that organizations create a meaningful standard for the names of their policies.
5. Under **Assignments**, select **Users or workload identities**.
    1. Under **Include**, select **All users**.
    2. Under **Exclude**, select **Users and groups** and choose your organization's emergency access or break-glass accounts.
    3. Select **Done**.
6. Under **Target resources** &gt; **Include**, select **All resources (formerly 'All cloud apps')**.
7. Under **Conditions** &gt; **User risk**, set **Configure** to **Yes**.
    1. Under **Configure user risk levels needed for policy to be enforced**, select **High**. [This guidance is based on Microsoft recommendations and might be different for each organization](../../id-protection/howto-identity-protection-configure-risk-policies#choosing-acceptable-risk-levels)
    2. Select **Done**.
8. Under **Access controls** &gt; **Grant**, select **Grant access**.
    1. Select **Require risk remediation**. The **Require authentication strength** grant control is automatically selected. Choose the strength appropriate for your organization.
    2. Select **Select**.
9. Under **Session**, **Sign-in frequency - Every time** is automatically applied as a session control and is mandatory.
10. Confirm your settings and set **Enable policy** to **Report-only**.
11. Select **Create** to create your policy.

After confirming your settings using [policy impact or report-only mode](concept-conditional-access-report-only#reviewing-results), move the **Enable policy** toggle from **Report-only** to **On**.

## Remediate risk with identity verification

Identity verification provides a separate risk-remediation path. Before configuring the policy, [create an identity verification profile](../authentication/concept-authentication-verified-id#create-and-manage-identity-verification-profiles) with **Profile purpose** set to **All** or **Verification** and a provider and credential type that support your risk scenario. For tenant-issued credentials, select **Verification**. Use [Configure risk policies](../../id-protection/howto-identity-protection-configure-risk-policies) to configure the policy, test the user journey, and check the remediation outcome.

Review [Identity verification licensing](../../fundamentals/licensing#identity-verification) for the requirements that apply to this remediation path. Don't assume that the user-risk policy license requirement above covers every identity verification capability.

Don't substitute the **Require risk remediation** steps above for identity verification configuration. That control covers password-based and passwordless users and doesn't automatically use identity verification.

Use the risk conditions supported for identity verification in your tenant. Resource-access verification and risk remediation are different outcomes: check both the verification result and the applicable risk outcome in your pilot. Don't assume that every successful identity verification clears every risk state.

Preserve emergency access and approved user exclusions when configuring identity verification for risk remediation. Report-only mode evaluates which policies could apply without triggering identity verification. Don't interpret report-only results as actual identity verification or cleared risk. Conduct enforcement and remediation tests separately with approved pilot users before expanding scope.
