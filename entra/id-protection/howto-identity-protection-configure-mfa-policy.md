---
source: https://learn.microsoft.com/entra/id-protection/howto-identity-protection-configure-mfa-policy
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "sOCmZZNX+TXip/eDdeM5UO/O6ts="
last_modified: Tue, 08 Dec 2026 09:00:24 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-configure-mfa-policy
sha256: 86646b1dff43b26323994b302506ae349d759135b7dd7229454e7a570a4dfb80
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the MFA registration policy - Microsoft Entra ID Protection

Microsoft helps you manage the deployment of multifactor authentication (MFA) by configuring the Microsoft Entra ID Protection policy to require MFA registration regardless of the modern authentication app you're signing in to. Multifactor authentication provides a means to verify who you are using more than just a username and password. It provides a second layer of security to user sign-ins. In order for users to be able to respond to MFA prompts, they must first register authentication methods, like the Microsoft Authenticator app.

We recommend that you require multifactor authentication for all user sign-ins. [Based on our studies](https://www.microsoft.com/security/security-insider/microsoft-digital-defense-report-2023), your account is more than 99% less likely to be compromised if you use MFA. Even if you don't require MFA all the time, this policy ensures your users are ready when MFA is needed.

For more information, see the article [Common Conditional Access policy: Require MFA for all users](../identity/conditional-access/policy-all-users-mfa-strength).

## Prerequisites

- The Microsoft Entra ID P2 or Microsoft Entra Suite license is required for full access to Microsoft Entra ID Protection features, including modifying the MFA registration policy.
    - For a detailed list of capabilities for each license tier, see [What is Microsoft Entra ID Protection](overview-identity-protection).
- The [Security Administrator](../identity/role-based-access-control/permissions-reference#security-administrator) role is the least privileged role required to **create or edit risk-based policies**.

## Policy configuration

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Security Administrator](../identity/role-based-access-control/permissions-reference#security-administrator).
2. Browse to **ID Protection** &gt; **Dashboard** &gt; **Multifactor authentication registration policy**.
    1. Under **Assignments** &gt; **Users**.
        1. Under **Include**, select **All users** or **Select individuals and groups** if limiting your rollout.
        2. Under **Exclude**, select **Users and groups** and choose your organization's emergency access or break-glass accounts.
3. Set **Policy enforcement** to **Enabled**.
4. Select **Save**.

## User experience

Microsoft Entra ID Protection prompts your users to register the next time they sign in interactively, and they have 14 days to complete registration. During this 14-day period, they can bypass registration if MFA isn't required as a condition, but at the end of the period, they must register before they can complete the sign-in process.

For an overview of the related user experience, see the following:

- [Sign-in experiences with Microsoft Entra ID Protection](concept-identity-protection-user-experience).
