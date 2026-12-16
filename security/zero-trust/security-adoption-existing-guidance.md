---
source: https://learn.microsoft.com/security/zero-trust/security-adoption-existing-guidance
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "5oW9Qz2mo7e+g+sfAYUuy3k/A1M="
last_modified: Fri, 04 Dec 2026 08:56:25 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/security-adoption-existing-guidance
sha256: 917abbea4675a78777078f287295ec534fd2bc9351a0f80e8f01ba2aac81e382
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How existing security guidance fits into SAF

The Microsoft Security Adoption Framework (SAF) builds on established Microsoft security guidance rather than replacing it. SAF provides the adoption structure that connects business outcomes, roles, security disciplines, technologies, and technical solutions.

Existing guidance relates to SAF in three ways:

- **Integrated into SAF:** Relevant concepts or guidance are incorporated into SAF. Start with the corresponding SAF content.
- **SAF-aligned experience:** The resource helps stakeholders apply SAF through facilitated planning, assessment, or decision-making.
- **Companion guidance:** The resource remains independent and provides specialized depth for architecture, engineering, implementation, or operations.

The relationships in this article identify useful reading and implementation paths. They aren't compliance mappings or statements of equivalence.

[![Diagram showing how SAF integrates selected guidance and connects to complementary Microsoft security guidance.](media/adoption-guidance-context.png)](media/adoption-guidance-context.png#lightbox)

## Guidance mapping

| Existing Microsoft guidance | Where it fits in SAF | Relationship to SAF |
| --- | --- | --- |
| **[CISO workshop](workshop-business-security-leaders)** | [Strategy, integration, and governance](security-adoption-discipline-strategy) | **Integrated component of SAF.** Provides strategy, program, and governance guidance for security leaders. |
| **[Microsoft Cybersecurity Reference Architectures (MCRA)](microsoft-reference-architecture)** | [Security architecture](security-adoption-discipline-architecture) | **Integrated component of SAF.** Provides reference architectures and technical planning guidance across security disciplines and technologies. |
| **[Immutable Laws of Security](security-adoption-discipline-architecture-tips)** | [Security architecture](security-adoption-discipline-architecture) and [security disciplines](security-adoption-discipline-overview) | **Integrated component of SAF.** Provides durable security design principles used to inform and validate security decisions. |
| **[Privileged access guidance](/en-us/security/privileged-access-workstations/overview)** | [Access and identity](security-adoption-discipline-identity-access) | **Integrated component of SAF.** Provides guidance for protecting privileged access, including privileged access workstations and related controls. |
| **[Microsoft Security Development Lifecycle (SDL)](https://www.microsoft.com/securityengineering/sdl/)** | [Development security](security-adoption-discipline-development) | **Complements SAF.** Provides deeper engineering practices and lifecycle guidance for secure development. |
| **[Incident-response playbooks](security-operations-incident-response-playbooks)** | [Security operations (SecOps)](security-adoption-discipline-security-operations) | **Integrated component of SAF.** Provides operational guidance for preparing for and responding to security incidents. |
| **[SAF workshops](workshop-business-overview)** | [Multiple security disciplines](security-adoption-discipline-overview) | **Integrated component of SAF.** Provides facilitated planning, stakeholder alignment, decision-making, and roadmap development across multiple SAF disciplines. |
| **[Zero Trust assessment](assessment/overview)** | [Technologies](deploy/overview) and [technical solutions](implement-overview) | **Complements SAF.** Helps organizations assess and improve implementation of Zero Trust technology controls. |
| **[Zero Trust Workshop](workshop-zero-trust-overview)** | [Technologies](deploy/overview), [Development Security](security-adoption-discipline-development), and [SecOps](security-adoption-discipline-security-operations) | **SAF-aligned experience.** Uses workshop pillars to organize Zero Trust planning. Most pillars focus on technology areas; the DevSecOps and SecOps pillars map to SAF security disciplines. |

## Use the mapping

Integrated components such as the CISO workshop, MCRA, privileged access guidance, the Immutable Laws of Security, and incident-response playbooks contribute directly to SAF disciplines and guidance. Other resources, such as SDL, the Zero Trust assessment, and the Zero Trust Workshop, complement SAF with deeper engineering, assessment, planning, and implementation guidance.

Use these resources as part of an integrated security program rather than as separate or competing frameworks. SAF provides the organizing model that connects this guidance to business outcomes, security disciplines, technologies, roles, and implementation.
