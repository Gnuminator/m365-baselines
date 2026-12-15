---
source: https://learn.microsoft.com/entra/identity/monitoring-health/recommendation-turn-off-per-user-mfa
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "wNIM03wjz4SC14B9RPItzGD7p4M="
last_modified: Sat, 05 Dec 2026 09:54:38 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/monitoring-health/recommendation-turn-off-per-user-mfa
sha256: 94c28e08f3e11c6b261cfe9572b5f8061befe4800be8e1fd701f6008cc267449
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Turn off per user MFA in Microsoft Entra ID - Microsoft Entra ID

[Microsoft Entra recommendations](overview-recommendations) is a feature that provides you with personalized insights and actionable guidance to align your tenant with recommended best practices.

This article covers the recommendation to switch per-user multifactor authentication (MFA) accounts to Conditional Access MFA accounts. This recommendation is called `switchFromPerUserMFA` in the recommendations API in Microsoft Graph.

## Prerequisites

There are different role requirements for viewing or updating a recommendation. Use the least-privileged role for the type of access needed. For a full list of roles, see [Least privileged roles by task](../role-based-access-control/delegate-by-task#monitoring-and-health---recommendations-least-privileged-roles).

| Microsoft Entra role | Access type |
| --- | --- |
| Reports Reader | Read-only |
| Security Reader | Read-only |
| Global Reader | Read-only |
| Authentication Policy Administrator | Update and read |
| Exchange Administrator | Update and read |
| Security Administrator | Update and read |
| `DirectoryRecommendations.Read.All` | Read-only in Microsoft Graph |
| `DirectoryRecommendations.ReadWrite.All` | Update and read in Microsoft Graph |

Some recommendations might require a P2 or other license. For more information, see the [Recommendations overview table](overview-recommendations#recommendations-overview-table).

## Description

As an admin, you want to maintain security for your company’s resources, but you also want your employees to easily access resources as needed. MFA enables you to enhance the security posture of your tenant.

In your tenant, you can enable MFA on a per-user basis. In this scenario, your users perform MFA each time they sign in. There are some exceptions, such as when they sign in from trusted IP addresses or when the "remember MFA on trusted devices" feature is turned on. While enabling MFA is a good practice, switching per-user MFA to MFA based on [Conditional Access](../conditional-access/overview) can reduce the number of times your users are prompted for MFA.

This recommendation shows up if:

- You have per-user MFA configured for at least 5% of your users.
- Conditional Access policies are active for more than 1% of your users (indicating familiarity with Conditional Access policies).

## Value

This recommendation improves your user's productivity and minimizes the sign-in time with fewer MFA prompts. Conditional Access and MFA used together help ensure that your most sensitive resources can have the tightest controls, while your least sensitive resources can be more freely accessible. For an overview of available functionality in Conditional Access, see [Building a Conditional Access policy](../conditional-access/concept-conditional-access-policies).

## Action plan

1. Require MFA using a Conditional Access policy.

    - [Enable Microsoft Entra multifactor authentication with Conditional Access](../authentication/tutorial-enable-azure-mfa).
    - Ensure that you're covering all resources and users you would like to secure with MFA.
2. Ensure that the per-user MFA configuration is turned off.

    1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Authentication Policy Administrator](../role-based-access-control/permissions-reference#authentication-policy-administrator).
    2. Browse to **Users** &gt; **All users** and select the **Per-user MFA** button.

    [![Screenshot of the per-user MFA button in Microsoft Entra admin center.](media/recommendation-turn-off-per-user-mfa/disable-per-user-mfa.png)](media/recommendation-turn-off-per-user-mfa/disable-per-user-mfa-expanded.png#lightbox)

    1. Select **Disable MFA** for all users who had this option enabled.

    ![Screenshot of the per-user MFA settings in the admin center.](media/recommendation-turn-off-per-user-mfa/per-user-mfa-details.png)

After all users are migrated to Conditional Access MFA accounts, the recommendation status automatically updates the next time the service runs. Continue to review your Conditional Access policies.
