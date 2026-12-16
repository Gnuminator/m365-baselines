---
source: https://learn.microsoft.com/microsoft-365/education/guide/0-start-baseline/start-identity
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "wmD7s8rykFOvP3hGSrMb0XcIDY4="
last_modified: Sat, 12 Dec 2026 08:28:32 GMT
learn_updated_at: 2026-12-10T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/education/guide/0-start-baseline/start-identity
sha256: 8a66c46127c944a2893ae3a01e87ca0f8c10db178807d7b79c9e971f8d85d807
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Identity - Deployment Guide checklist - M365 Education

![](../images/sections/baselinesm.png)

Identity creation includes user provisioning, authentication, permissions, global administration accounts, groups, and applications used to manage internal and external accounts.

## Products

- Microsoft 365 A1
- Microsoft Entra ID

### Options

- Microsoft Entra ID P1
- Microsoft Entra ID P2

## Deployment guide steps

### Review identity terms

| - | Step |
| --- | --- |
| ☐ | [Identity management and access types](../2-baseline/identity/baseline-identity#step-1-understand-identity-definitions) |
|  | ╶ Types of identity management systems (IdM) |
|  | ╶ Types of identity access management systems (IAM) |

### Microsoft Entra Basic

| - | Step |
| --- | --- |
| ☐ | [Initial configuration steps for Microsoft Entra ID - Basic](../2-baseline/identity/baseline-identity-entrabasics#step-2-configure-microsoft-entra-id---basic) |
| ☐ | [On-premises and hybrid considerations](../2-baseline/identity/baseline-identity-entrabasics#on-premises-and-hybrid-considerations) |
| ☐ | [User and group provisioning](../2-baseline/identity/baseline-identity-entrabasics#user-and-group-provisioning) |
| ☐ | [Multifactor authentication and conditional access](../2-baseline/identity/baseline-identity-entrabasics#multifactor-authentication-and-conditional-access) |
| ☐ | [Identity governance](../2-baseline/identity/baseline-identity-entrabasics#identity-governance) |
| ☐ | [Event logging and reporting](../2-baseline/identity/baseline-identity-entrabasics#event-logging-and-reporting) |
| ☐ | [Deploy Devices](../2-baseline/identity/baseline-identity-entrabasics) |
|  | ╶ Automatic Intune enrollment via Microsoft Entra Join |

### Identity applications

| - | Step |
| --- | --- |
| ☐ | [Applications](../2-baseline/identity/baseline-identity-apps#deploy-parent-contacts) |
|  | ╶ Deploy parent contacts |
| ☐ | [App Security](../2-baseline/identity/baseline-identity-apps#block-user-consent-apps) |
|  | ╶ Block user consent apps |

### Operations

| - | Step |
| --- | --- |
| ☐ | [Block Microsoft 365 Group, SharePoint site, Teams creation for Students](../2-baseline/identity/baseline-identity-ops#block-microsoft-365-group-sharepoint-site-and-team-creation-for-students) |
| ☐ | [Restrict access to Microsoft Entra Admin Center](../2-baseline/identity/baseline-identity-ops#restrict-access-to-microsoft-entra-admin-center) |
| ☐ | [Deploy administrative units](../2-baseline/identity/baseline-identity-ops#deploy-administrative-units) |
| ☐ | [Deploy education attributes like user role, grade, school ID](../2-baseline/identity/baseline-identity-ops#deploy-education-attributes-like-user-role-grade-and-school-id) |

### Identity lifecycle

| - | Step |
| --- | --- |
| ☐ | [Develop inactive and departed user cleanup strategy](../2-baseline/identity/baseline-identity-lifecycle) |

### Security identity

| - | Step |
| --- | --- |
| ☐ | [Security defaults](../2-baseline/identity/baseline-identity-security#security-defaults) |
| ☐ | [Block legacy authentication or disable basic authentication in exchange](../2-baseline/identity/baseline-identity-security#block-legacy-authentication-or-disable-basic-authentication-in-exchange) |
| ☐ | [Deploy at least one more global account admin](../2-baseline/identity/baseline-identity-security#deploy-at-least-one-more-global-admin-account) |
| ☐ | [Only use admin accounts for admin purposes](../2-baseline/identity/baseline-identity-security#only-use-admin-accounts-for-admin-purposes) |
| ☐ | [Set passwords to never expire](../2-baseline/identity/baseline-identity-security#set-passwords-to-never-expire) |
| ☐ | [Enable teachers or school admins to reset student passwords](../2-baseline/identity/baseline-identity-security#enable-teachers-or-school-admins-to-reset-student-passwords) |
| ☐ | [Disable MFA registration campaigns](../2-baseline/identity/baseline-identity-security#disable-mfa-registration-campaigns) |
| ☐ | [Require and train all users on healthy password formation and use](../2-baseline/identity/baseline-identity-security#require-and-train-all-users-on-healthy-passwords-formation-and-use) |
| ☐ | [Restrict end users from creating security groups](../2-baseline/identity/baseline-identity-security#restrict-end-users-from-creating-security-groups) |
| ☐ | [Deploy age groups and consent status](../2-baseline/identity/baseline-identity-security#deploy-age-groups-and-consent-status) |
| ☐ | [Deploy security groups](../2-baseline/identity/baseline-identity-security#deploy-security-groups) |

### Access controls

| - | Step |
| --- | --- |
| ☐ | [Configure external guest user access and invitation](../2-baseline/identity/baseline-identity-access#configure-external-and-guest-user-access-and-invitation) |
