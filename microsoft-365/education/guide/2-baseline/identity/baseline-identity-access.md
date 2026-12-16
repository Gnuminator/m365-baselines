---
source: https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/identity/baseline-identity-access
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "wKQuTMgMS2YGd98WsITmvXs+ORk="
last_modified: Fri, 11 Dec 2026 12:59:54 GMT
learn_updated_at: 2026-12-10T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/education/guide/2-baseline/identity/baseline-identity-access
sha256: bf2a81b94135f846bb2d70ef22cd9b12ce6fd601cdcae07a3487141d6ddbbb28
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 8 - Manage access controls - M365 Education

![](../../images/pillars/icon-identity.png)

![](../../images/sections/baselinesm.png)

This article helps define options for identity access configuration for external and guest users in education organizations.

## Roles and responsibilities

- IT Admin
- Identity Admin
- Security Admin

## Configure external and guest user access and invitation

Guests in your Microsoft 365 tenant inherit their permissions based on the **External Collaboration** settings set by the administrator. Microsoft recommends K12 organizations set the guest user access setting to most restrictive, unless you have a specific use case where guests require broader directory and group visibility and permissions. [Learn more.](/en-us/entra/identity/users/users-restrict-guest-permissions#update-in-the-azure-portal)

Additionally, Microsoft recommends K12 organizations to limit guest invitations to only those users with specific admin roles to prevent students and unauthorized staff from inviting guests into the tenant and potentially exposing students and their data to others outside the organization and tenant boundary.

Finally, Microsoft recommends disabling guest user self-service signup and enabling external user leave settings so guests can remove themselves from the organization as appropriate. [Learn more.](/en-us/entra/identity/users/users-restrict-guest-permissions)

Note

For education scenarios: Microsoft recommends the most restrictive guest access settings to ensure external users aren't inadvertently exposed to students, and vice versa, and limiting guest invites to just those admins and/or faculty that absolutely require the ability to invite guests. This approach helps prevent unwanted guests in the tenant with access to student data and the ability to communicate and collaborate with students.
