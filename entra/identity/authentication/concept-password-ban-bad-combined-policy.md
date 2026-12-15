---
source: https://learn.microsoft.com/entra/identity/authentication/concept-password-ban-bad-combined-policy
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "kXsR9HZCXVJ5BEIxEs1q4jFjC+A="
last_modified: Sat, 05 Dec 2026 09:11:49 GMT
learn_updated_at: 2026-06-12T07:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/authentication/concept-password-ban-bad-combined-policy
sha256: f64c8ad73e82810ed769505060013a5b2cc4328589ee6f7d89d92bdf6b4a0623
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Combined password policy and check for weak passwords in Microsoft Entra ID - Microsoft Entra ID

Beginning in October 2021, Microsoft Entra validation for compliance with password policies also includes a check for [known weak passwords](concept-password-ban-bad) and their variants. This article explains details about the password policy criteria checked by Microsoft Entra ID.

## Microsoft Entra password policies

A password policy is applied to all user and admin accounts that are created and managed directly in Microsoft Entra ID. You can [ban weak passwords](concept-password-ban-bad) and define parameters to [lock out an account](howto-password-smart-lockout) after repeated bad password attempts. Other password policy settings can't be modified.

The Microsoft Entra password policy doesn't apply to user accounts synchronized from an on-premises AD DS environment using Microsoft Entra Connect unless you enable CloudPasswordPolicyForPasswordSyncedUsersEnabled. If CloudPasswordPolicyForPasswordSyncedUsersEnabled and password writeback are enabled, Microsoft Entra password expiration policy applies, but the on-premises password policy takes precedence for length, complexity, and so on.

The following Microsoft Entra password policy requirements apply for all passwords that are created, changed, or reset in Microsoft Entra ID. Requirements are applied during user provisioning, password change, and password reset flows. You can't change these settings except as noted.

| Property | Requirements |
| --- | --- |
| Characters allowed | Uppercase characters (A - Z) Lowercase characters (a - z) Numbers (0 - 9) Symbols: - @ # $ % ^ & \* - \_ ! + = [ ] { } | \ : ' , . ? / ` ~ " ( ) ; &lt; &gt;- blank space |
| Characters not allowed | Unicode characters. Note: For Microsoft Entra External ID tenants, Unicode characters are allowed if the user is created by using Microsoft Graph API or Self-Service Sign-Up. |
| Password length | Passwords require - A minimum of 8 characters - A maximum of 256 characters |
| Password complexity | Passwords require three out of four of the following categories: - Uppercase characters - Lowercase characters - Numbers - Symbols Note: Password complexity check isn't required for Education tenants. |
| Password not recently used | When a user changes their password, the new password shouldn't be the same as the current password. |
| Password isn't banned by [Microsoft Entra Password Protection](concept-password-ban-bad) | The password can't be on the global list of banned passwords for Microsoft Entra Password Protection, or on the customizable list of banned passwords specific to your organization. |

## Password expiration policies

Password expiration policies are unchanged but they're included in this article for completeness. Those assigned at least the [User Administrator](../role-based-access-control/permissions-reference#user-administrator) role can use the [Microsoft Graph PowerShell cmdlets](/en-us/powershell/microsoftgraph/) to set user passwords not to expire.

Note

By default, only passwords for user accounts that aren't synchronized through Microsoft Entra Connect can be configured to not expire. For more information about directory synchronization, see [Connect AD with Microsoft Entra ID](../hybrid/connect/how-to-connect-password-hash-synchronization#password-expiration-policy).

You can also use PowerShell to remove the never-expires configuration, or to see user passwords that are set to never expire.

The following expiration requirements apply to other providers that use Microsoft Entra ID for identity and directory services, such as Microsoft Intune and Microsoft 365.

| Property | Requirements |
| --- | --- |
| Password expiry duration (Maximum password age) | Default value: **90** days. The value is configurable by using the [Update-MgDomain](/en-us/powershell/module/microsoft.graph.identity.directorymanagement/update-mgdomain) cmdlet from the Microsoft Graph PowerShell module. |
| Password expiry (Let passwords never expire) | Default value: **false** (indicates that password's have an expiration date). The value can be configured for individual user accounts by using the [Update-MgUser](/en-us/powershell/module/microsoft.graph.users/update-mguser) cmdlet. |
