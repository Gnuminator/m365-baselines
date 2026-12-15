---
source: https://learn.microsoft.com/entra/architecture/resilience-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "0rGPiKeU+CyG2DA4F5EA6lCRzhU="
last_modified: Sat, 05 Dec 2026 09:49:56 GMT
learn_updated_at: 2026-04-17T17:20:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/resilience-overview
sha256: 9a68a166449a7158b25fb74e0646032d29d82186e6b1bf06d2f7ff3bbef29fc0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Resilience in identity and access management with Microsoft Entra ID - Microsoft Entra

Identity and access management (IAM) is a framework of processes, policies, and technologies. IAM facilitates the management of identities and what they access. It includes the many components supporting the authentication and authorization of user and other accounts in your system.

IAM resilience is the ability to endure disruption to system components and recover with minimal impact to your business, users, customers, and operations. Reducing dependencies, complexity, and single-points-of-failure, while ensuring comprehensive error handling, increases your resilience.

Disruption can come from any component of your IAM systems. To build a resilient IAM system, assume disruptions will occur and plan for them.

When planning the resilience of your IAM solution, consider the following elements:

- Your applications that rely on your IAM system
- The public infrastructures your authentication calls use, including telecom companies, Internet service providers, and public key providers
- Your cloud and on-premises identity providers
- Other services that rely on your IAM, and the APIs that connect them
- Any other on-premises components in your system

Whatever the source, recognizing and planning for the contingencies is important. However, adding other identity systems, and their resultant dependencies and complexity, may reduce your resilience rather than increase it.

To build more resilience in your systems, review the following articles:

- [Build resilience in your IAM infrastructure](resilience-in-infrastructure)
- [Build IAM resilience in your applications](resilience-app-development-overview)
- [Build resilience in your Customer Identity and Access Management (CIAM) systems](resilience-b2c)

## Related resources

- [Microsoft Entra deployment plans](deployment-plans) — deployment guidance including hybrid scenarios, authentication, and governance
- [Build resilience in your hybrid architecture](resilience-in-hybrid) — architecture diagrams for PHS, PTA, and Federation topologies
- [Identity and access management architecture in Azure](/en-us/azure/architecture/identity/identity-start-here) — reference architectures and design guidance
