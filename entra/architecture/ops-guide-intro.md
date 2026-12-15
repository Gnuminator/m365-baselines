---
source: https://learn.microsoft.com/entra/architecture/ops-guide-intro
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4oDsDoRkJNiAHtboY4so4aCcqGs="
last_modified: Sat, 05 Dec 2026 09:49:54 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/ops-guide-intro
sha256: cd7fb00e14974dca91a5976b48f11ef8c0ae0f931f0a134452488ba286b97cca
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra operations reference guide - Microsoft Entra

This operations reference guide describes the checks and actions you should take to secure and maintain the following areas:

- **[Identity and access management](ops-guide-iam)** - ability to manage the lifecycle of identities and their entitlements.
- **[Authentication management](ops-guide-auth)** - ability to manage credentials, define authentication experience, delegate assignment, measure usage, and define access policies based on enterprise security posture.
- **[Governance](ops-guide-govern)** - ability to assess and attest the access granted nonprivileged and privileged identities, audit, and control changes to the environment.
- **[Operations](ops-guide-ops)** - optimize the operations Microsoft Entra ID.

Some recommendations here might not be applicable to all customers' environment, for example, AD FS best practices might not apply if your organization uses password hash sync.

Note

These recommendations are current as of the date of publishing but can change over time. Organizations should continuously evaluate their identity practices as Microsoft products and services evolve over time. Recommendations can change when organizations subscribe to a different Microsoft Entra ID P1 or P2 license.

## Stakeholders

Each section in this reference guide recommends assigning stakeholders to plan and implement key tasks successfully. The following table outlines the list of all the stakeholders in this guide:

| Stakeholder | Description |
| --- | --- |
| IAM Operations Team | This team handles managing the day to day operations of the Identity and Access Management system |
| Productivity Team | This team owns and manages the productivity applications such as email, file sharing and collaboration, instant messaging, and conferencing. |
| Application Owner | This team owns the specific application from a business and usually a technical perspective in an organization. |
| InfoSec Architecture Team | This team plans and designs the Information Security practices of an organization. |
| InfoSec Operations Team | This team runs and monitors the implemented Information Security practices of the InfoSec Architecture team. |
