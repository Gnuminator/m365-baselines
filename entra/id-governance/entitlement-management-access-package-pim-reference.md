---
source: https://learn.microsoft.com/entra/id-governance/entitlement-management-access-package-pim-reference
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NAA0GAsnBxm9RtoT/Bdh/Auu8y8="
last_modified: Tue, 08 Dec 2026 08:40:57 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-pim-reference
sha256: 917a605de9793617506ee186545949cacd7e9cc5397b73d8d25458422cf4d60f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Using groups managed by Privileged Identity Management with access packages - Microsoft Entra ID Governance

This article contains information about Microsoft Entra ID behavior in scenarios where a group managed by PIM, and the access package expiration periods, differ. By assigning a group managed by PIM to an access package, you're able to assign eligible roles when an access package is requested. If you’re looking for a guide on setting up a group to assign eligible roles via access packages, see: [Assign eligible group membership and ownership in access packages via Privileged Identity Management for Groups (Preview)](entitlement-management-access-package-eligible).

## Shorter access package expiration

When an access package's expiration date is shorter than PIM's "*Expire eligible assignments after*" duration, then the PIM assignment expires when the access package expires.

### Example

| Access package policy assignment expiration | PIM policy max assignment duration | Microsoft Entra ID behavior |
| --- | --- | --- |
| 30 days | 365 days | Entitlement management sets a 365 day expiration on the PIM assignment when the access policy assignment is created, but removes the PIM assignment after the access policy assignment expires after 30 days. |

## Shorter PIM duration

When the PIM "*Expire eligible assignments after*" duration expires before the access package assignment, access is revoked when the PIM assignment expires irrespective of the access package's expiration date.

### Example

| Access package policy assignment expiration | PIM policy max assignment duration | Microsoft Entra ID behavior |
| --- | --- | --- |
| 180 days | 40 days | Entitlement management sets a 40 day expiration on the PIM assignment when the access policy assignment is created. On day 41, although the access package is still assigned, access is revoked. |

## Permanent access package assignment

If the Access package assignment is permanent, access is revoked based on when the PIM "*Expire eligible assignments after*" assignment expires.

### Example

| Access package policy assignment expiration | PIM Policy Max Assignment Duration | Microsoft Entra ID behavior |
| --- | --- | --- |
| None (permanent allowed) | 40 days | Entitlement management sets a 40 day expiration on the PIM assignment when the access policy assignment is created. On day 41, although the access package is still assigned, access is revoked. |

## Permanent PIM assignment

When the PIM "*Expire eligible assignments after*" assignment is permanent, it's removed only when the access package assignment expires.

### Example

| Access package policy assignment expiration | PIM Policy Max Assignment Duration | Microsoft Entra ID behavior |
| --- | --- | --- |
| 60 days | None (permanent allowed) | Entitlement management creates the PIM assignment and sets it to permanent on the access package policy assignment. Access is revoked on day 61 after the access package policy assignment expires. |

## Permanent access package and PIM assignment

If both the access package and PIM "*Expire eligible assignments after*" assignments are permanent, the PIM assignment remains as long as the access package assignment.

### Example

| Access package policy assignment expiration | PIM Policy Max Assignment Duration | Microsoft Entra ID behavior |
| --- | --- | --- |
| None (permanent allowed) | None (permanent allowed) | Entitlement management creates and sets the PIM assignment to permanent. The PIM assignment is only removed if the access package assignment is removed by other ways such as a removal request. |
