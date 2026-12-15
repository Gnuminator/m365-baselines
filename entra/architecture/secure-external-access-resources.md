---
source: https://learn.microsoft.com/entra/architecture/secure-external-access-resources
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "cBISqJB3Vte4V2WOt17Gv/sq0tE="
last_modified: Tue, 08 Dec 2026 13:46:26 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/secure-external-access-resources
sha256: 3480b1577432cfb4f29a5dcae605d1876bc4b7097a861f93961caa00802d6ff8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Plan a Microsoft Entra B2B collaboration deployment - Microsoft Entra

Secure collaboration with your external partners ensures they have correct access to internal resources, and for the expected duration. Learn about governance practices to reduce security risks, meet compliance goals, and ensure accurate access.

## Governance benefits

Governed collaboration improves clarity of ownership of access, reduces exposure of sensitive resources, and enables you to attest to access policy.

- Manage external organizations, and their users who access resources
- Ensure access is correct, reviewed, and time bound
- Empower business owners to manage collaboration with delegation

## Collaboration methods

Traditionally, organizations use one of two methods to collaborate:

- Create locally managed credentials for external users, or
- Establish federations with partner identity providers (IdP)

Both methods have drawbacks. For more information, see the following table.

| Area of concern | Local credentials | Federation |
| --- | --- | --- |
| Security | - Access continues after external user terminates - UserType is Member by default, which grants too much default access | - No user-level visibility  - Unknown partner security posture |
| Expense | - Password and multi-factor authentication (MFA) management - Onboarding process - Identity cleanup - Overhead of running a separate directory | Small partners can't afford the infrastructure, lack expertise, and might use consumer email |
| Complexity | Partner users manage more credentials | Complexity grows with each new partner, and increased for partners |

Microsoft Entra B2B integrates with other tools in Microsoft Entra ID, and Microsoft 365 services. Microsoft Entra B2B simplifies collaboration, reduces expense, and increases security.

## Microsoft Entra B2B benefits

- If the home identity is disabled or deleted, external users can't access resources
- User home IdP handles authentication and credential management
- Resource tenant controls guest-user access and authorization
- Collaborate with users who have an email address, but no infrastructure
- IT departments don't connect out-of-band to set up access or federation
- Guest user access is protected by the same security processes as internal users
- Clear end-user experience with no extra credentials required
- Users collaborate with partners without IT department involvement
- Guest default permissions in the Microsoft Entra directory aren't limited or highly restricted
