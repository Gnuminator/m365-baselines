---
source: https://learn.microsoft.com/security/zero-trust/security-adoption-antipatterns
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "GukNp4jttL/LbmvTKvz/CU2SYJI="
last_modified: Fri, 04 Dec 2026 08:56:22 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/security-adoption-antipatterns
sha256: 1f1112c66abc705d1087d523452204119eb522ac17512911f51872c72df5205c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Avoid security antipatterns

Security modernization can be slowed by recurring decision patterns that introduce avoidable risk, rework, and fragmentation. In the **Microsoft Security Adoption Framework (SAF)**, these recurring patterns are treated as antipatterns and are addressed by aligning business outcomes, security disciplines, and implementation decisions.

An **antipattern** is a commonly repeated approach that might seem effective in the short term but often leads to issues or failure over the long term. If you don't address these patterns, they can cause slowdowns or failures.

## Why antipatterns matter

Antipatterns commonly appear during high-pressure modernization efforts when local optimization is prioritized over end-to-end outcomes.

If you leave them unaddressed, they can:

- Delay or fragment security modernization.
- Increase operational overhead and tool sprawl.
- Reduce detection and response effectiveness.
- Create governance gaps and unclear accountability.

## Common cross-discipline antipatterns

Use this table to identify common antipatterns and the SAF guidance that helps address each one.

| **Antipattern area** | **Typical symptoms** | **SAF guidance** |
| --- | --- | --- |
| **Strategy and governance gaps** | Security decisions are reactive, inconsistent, or disconnected from business priorities. | [Establish Security Strategy, Integration, and Governance](security-adoption-discipline-strategy) and [engage business leaders in strategy](security-adoption-discipline-strategy-engage). |
| **Architecture fragmentation** | Technical solutions are deployed without an end-to-end architecture or clear integration model. | [Establish a Security Architecture discipline](security-adoption-discipline-architecture) and [review architecture antipatterns and tips](security-adoption-discipline-architecture-tips). |
| **Identity and access silos** | Identity, network, and privileged access are planned separately, producing inconsistent controls and user friction. | [Establish an Identity and Access discipline](security-adoption-discipline-identity-access) and [design a privileged access architecture](security-adoption-discipline-identity-access-privileged-model). |
| **SecOps tool-first execution** | Large volumes of telemetry are collected or tools are deployed without measurable detection and response outcomes. | [Establish a SecOps discipline](security-adoption-discipline-security-operations) and [avoid SecOps antipatterns](security-adoption-discipline-security-operations-common-issues). |
| **Posture without prioritization** | Findings accumulate but remediation focus is weak, resulting in little measurable risk reduction. | [Establish a Security Posture discipline](security-adoption-discipline-posture) and [improve posture and compliance outcomes](security-adoption-scenario-improve-posture). |
| **Implementation not tied to outcomes** | Controls are implemented without clear business-scenario mapping, resulting in uneven adoption and low confidence. | [Review business scenarios](security-adoption-business-scenarios-overview) and [connect scenarios to technologies](security-adoption-business-scenarios-technologies). |

## Use workshop resources

For teams that want structured facilitation, SAF workshops can help identify and correct antipatterns in planning and execution:

- [SAF workshops overview](workshop-business-overview)
- [CISO workshop](workshop-business-security-leaders)
- [SecOps workshop](workshop-business-security-operations)

## Download consolidated antipattern reference

Use this reference for discussion and planning sessions:

- [Common security antipatterns (PDF)](https://download.microsoft.com/download/5/d/3/5d3058a9-501b-4c13-9c95-9664c303bb97/antipatterns.pdf)
