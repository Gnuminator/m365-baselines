---
source: https://learn.microsoft.com/entra/identity/authentication/concept-authentication-strength-external-users
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "glicvsS746UIqv9N3iu75WCJJNo="
last_modified: Sat, 05 Dec 2026 09:52:51 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strength-external-users
sha256: ecb99a60b4aa57825a2542fb0003ed703578753f8204a4f8efb6fea0fa2871ac
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How Conditional Access Authentication Strengths Work for External Users - Microsoft Entra ID

Authentication strengths are especially useful for restricting external access to sensitive apps in your organization. They can enforce specific authentication methods, such as phishing-resistant methods, for external users.

When you apply a Conditional Access authentication strength policy to external Microsoft Entra users, the policy works together with multifactor authentication (MFA) trust settings in your cross-tenant access settings to determine where and how the external user must perform MFA. A Microsoft Entra user authenticates in their home Microsoft Entra tenant. When the user accesses your resource, Microsoft Entra ID applies the policy and checks if you enabled MFA trust.

Note

Enabling MFA trust is optional for business-to-business (B2B) collaboration but is *required* for [B2B direct connect](../../external-id/b2b-direct-connect-overview#multifactor-authentication-mfa).

In external user scenarios, the authentication methods that can satisfy authentication strengths vary, depending on whether the user is completing MFA in the home tenant or the resource tenant. The following table indicates the allowed methods in each tenant. If a resource tenant opts to trust claims from external Microsoft Entra organizations, the resource tenant for MFA accepts only the claims listed in the table's "Home tenant" column. If the resource tenant disables MFA trust, the external user must complete MFA in the resource tenant by using one of the methods listed in the "Resource tenant" column.

| Authentication method | Home tenant | Resource tenant |
| --- | --- | --- |
| Text message as second factor | ✅ | ✅ |
| Voice call | ✅ | ✅ |
| Microsoft Authenticator push notification | ✅ | ✅ |
| Microsoft Authenticator phone sign-in | ✅ |  |
| OATH software token | ✅ | ✅ |
| OATH hardware token | ✅ |  |
| FIDO2 security key | ✅ |  |
| Windows Hello for Business | ✅ |  |
| Certificate-based authentication | ✅ |  |

For more information about how to set authentication strengths for external users, see [Require multifactor authentication strengths for external users](../conditional-access/policy-guests-mfa-strength).

## User experience for external users

A Conditional Access authentication strength policy works together with [MFA trust settings](../../external-id/cross-tenant-access-settings-b2b-collaboration) in your cross-tenant access settings. First, a Microsoft Entra user authenticates with their own account in the home tenant. When the user tries to access your resource, Microsoft Entra ID applies the Conditional Access authentication strength policy and checks if you enabled MFA trust:

- **If MFA trust is enabled**: Microsoft Entra ID checks the user's authentication session for a claim that indicates MFA was fulfilled in the user's home tenant. See the preceding table for authentication methods that are acceptable for MFA when they're completed in an external user's home tenant.

    If the session contains a claim that indicates the MFA policies are already met in the user's home tenant, and the methods satisfy the authentication strength requirements, the user is allowed access. Otherwise, Microsoft Entra ID presents the user with a challenge to complete MFA in the home tenant by using an acceptable authentication method.
- **If MFA trust is disabled**: Microsoft Entra ID presents the user with a challenge to complete MFA in the resource tenant by using an acceptable authentication method. See the preceding table for authentication methods that are acceptable for MFA by an external user.
