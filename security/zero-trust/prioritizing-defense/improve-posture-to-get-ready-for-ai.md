---
source: https://learn.microsoft.com/security/zero-trust/prioritizing-defense/improve-posture-to-get-ready-for-ai
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ZY7i6/JMaPrj4dRAY/83DmARPfA="
last_modified: Fri, 04 Dec 2026 08:56:21 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/prioritizing-defense/improve-posture-to-get-ready-for-ai
sha256: 3ecce8270f18147cb854b63834ae6333d46c6a485bad5afe44ebb21457e81542
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Improve posture to get ready for AI

Improving posture to get ready for AI means establishing a defensible device, application, data, software, and infrastructure baseline before AI systems and agents inherit the environment. The work reduces reachable attack surface, closes common control gaps, and prioritizes remediation where it reduces the most business risk.

This guidance provides detailed implementation continuity for work described in the [Secure your foundations](/en-us/security/saf/scenarios/ai-security/security-foundations) AI security transformation theme. Use the [Microsoft Security Adoption Framework (SAF)](../security-adoption-model) to coordinate this work across business scenarios, security disciplines, roles, technologies, and technical solutions.

## Why this work matters

AI gives attackers new ways to discover, analyze, and chain vulnerabilities at greater speed. Many of the weaknesses they exploit remain familiar:

- unmanaged or noncompliant devices;
- organizational data leaving managed applications;
- unnecessary internet-facing exposure and attack paths to critical assets;
- unpatched software and operating systems;
- vulnerable open-source dependencies and software supply chains;
- weaknesses in application and infrastructure code; and
- unmanaged identities, credentials, and secrets.

AI adoption raises the stakes because AI systems and agents can inherit the posture of the devices, identities, services, data, software, and infrastructure they can reach. Strengthening these foundations reduces risk before AI increases scale and connectivity.

## Prioritize posture improvements

Use [Secure Now](https://aka.ms/SecureNow) and [Microsoft Security Exposure Management](/en-us/security-exposure-management/microsoft-security-exposure-management) to review current recommendations, prioritize work, and track progress. Connect the implementation work to SAF so priorities, ownership, and measures are sustained after an individual initiative is complete.

| Initiative | Durable outcome | Primary SAF connection | Implementation resource |
| --- | --- | --- | --- |
| Manage organizational devices | Devices that access organizational resources are known, managed, monitored, and assigned to accountable owners. | [Security posture management](../security-adoption-discipline-posture), [endpoints](../deploy/endpoints) | [Manage devices with Intune](../manage-devices-with-intune-overview) |
| Implement device compliance requirements | Access decisions include device health and policy compliance instead of relying on identity alone. | [Access and identities](../security-adoption-discipline-identity-access), [endpoints](../deploy/endpoints) | [Set up compliance policies](../manage-devices-with-intune-compliance-policies) and [require device compliance](../manage-devices-with-intune-require-compliance) |
| Protect organizational data in managed applications | Work data remains protected in approved applications, including on devices the organization does not manage. | [Data security](../security-adoption-discipline-data), [endpoints](../deploy/endpoints) | [Protect apps](../manage-devices-with-intune-app-protection) and [implement data loss prevention](../manage-devices-with-intune-dlp-mip) |
| Reduce internet-facing exposure | Unnecessary exposure and reachable attack paths to critical assets are removed or controlled. | [Security posture management](../security-adoption-discipline-posture), [infrastructure](../deploy/infrastructure), [networks](../deploy/networks) | [Microsoft Security Exposure Management](/en-us/security-exposure-management/microsoft-security-exposure-management) |
| Improve patching and vulnerability management | Remediation is prioritized by asset criticality, reachability, exploitability, and business impact. | [Security posture management](../security-adoption-discipline-posture), [infrastructure security](../security-adoption-discipline-infrastructure) | [Secure Now](https://aka.ms/SecureNow) |
| Secure the software supply chain | Dependencies, build systems, artifacts, and publishing processes use approved, observable security controls. | [Development security](../security-adoption-discipline-development), [development security implementation patterns](/en-us/security/saf/disciplines/development/implementation-patterns) | [Microsoft Security Development Lifecycle](https://www.microsoft.com/securityengineering/sdl/) and [protect the software supply chain](../sfi/protect-software-supply-chain) |
| Scan and remediate code | Security weaknesses are found and fixed through repeatable engineering workflows before and after deployment. | [Development security](../security-adoption-discipline-development), [applications](../deploy/applications) | [Secure source code with GitHub Advanced Security](../sfi/secure-source-code-github-advanced-security) |

## Coordinate the work through SAF

Treat the initiatives as connected parts of the security program:

- Use [Strengthen posture and compliance](../security-adoption-scenario-improve-posture) to define the overall business outcome and measures.
- Use [Adopt and secure AI](../security-adoption-scenario-secure-ai) to connect foundation work to AI adoption and AI-specific risk.
- Use [Security posture management](../security-adoption-discipline-posture) to maintain inventory, exposure analysis, prioritization, remediation, and verification.
- Use [Security roles and responsibilities](../security-adoption-roles) to assign accountable owners and cross-team decision rights.
- Use [technologies](../deploy/overview) and [technical solutions](../implement-overview) to reach canonical implementation guidance.
- Use the [AI security workshop](../workshop-zero-trust-ai-security) to assess implementation areas and create a roadmap.

## Outcomes and measures

Expected outcomes include:

- managed and compliant devices use an approved security baseline;
- data remains protected in managed applications and approved repositories;
- attack paths from internet-facing systems to critical assets trend down;
- vulnerability and patch work is prioritized according to business risk;
- software dependencies, pipelines, code, and artifacts use repeatable security controls; and
- AI systems and agents inherit a governed, measured foundation rather than unmanaged exposure.

Consider measures such as:

- percentage of critical assets with a named accountable owner;
- percentage of corporate devices enrolled in management and compliant with policy;
- percentage of applicable users covered by application protection policies;
- number of reachable attack paths from internet-facing assets to critical assets;
- patch and vulnerability remediation performance by asset criticality and service-level objective;
- percentage of production builds that use approved pipelines, code scanning, dependency controls, and software bills of materials; and
- Secure Now or exposure-management initiative progress compared with the organization's target and baseline.
