---
source: https://learn.microsoft.com/security/zero-trust/workshop-zero-trust-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "o+bSM7TzgZaMASBnBYDSEDheRWA="
last_modified: Fri, 04 Dec 2026 04:21:49 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/workshop-zero-trust-overview
sha256: cf73734ed7837b4ac842c950408f22d4fb7bdf1fb1552eb0e386cef122d7f67a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Zero Trust Workshop

The [Microsoft Zero Trust Workshop](https://microsoft.github.io/zerotrustassessment/docs/intro) provides a guidance tool for organizations on a security journey. The Workshop helps you to define a coherent, actionable security strategy and deployment plan based on Zero Trust principles, across the IT landscape.

## Why use the Workshop?

Implementing security based on Zero Trust principles can be overwhelming. It's difficult to know where to start, what to enable first, or how to measure existing state or progress.

The Workshop helps you to:

- Understand how Microsoft implements security with Zero Trust principles.
- Assess the state of your current security posture.
- Define an actionable implementation roadmap based on real assessment data.
- Align with Microsoft security solutions.
- Get practical recommendations and best practices for deploying security with Microsoft tools and services.
- Track progress with an interactive and continuous improvement plan.

## What's in the Workshop?

The Zero Trust Workshop contains a number of components

| **Component** | **Details** |
| --- | --- |
| [**Assessment tool**](assessment/overview) | An assessment tool (PowerShell module) that you run in your environment to assess and improve your security posture and baseline. It provides the technical backbone of the Workshop and ensures that Workshop findings and outcomes are based on real data and analysis. The assessment: - Collects configuration data from your tenant. - Checks your environment configuration against a broad range of Zero Trust best practices. - Produces scores, gaps, and recommendations for each Zero Trust pillar and Microsoft Secure Future Initiative (SFI) pillar. |
| [**Workshop tool**](https://microsoft.github.io/zerotrustassessment/docs/videos/IntroductionToZT) | A single-page app that helps you to document your Zero Trust progress, and develop an actionable roadmap for your journey. |
| **Workshop guidance** | Workshop articles provide written guidance for facilitators and participants. The guidance is organized around Zero Trust workshop pillars: - [**Identity**](workshop-zero-trust-identity), the primary Zero Trust control plane protecting users, admins, service accounts, and workload identities. - [**Devices**](workshop-zero-trust-devices), ensuring that all endpoints access corporate resources and healthy, compliant, and monitored. - [**Data**](workshop-zero-trust-data), protecting sensitive information, including documents, emails, databases, structured and unstructured data. - [**Networking**](workshop-zero-trust-networking), related to infrastructure, protecting network traffic, segmentation boundaries, and connectivity. - [**Infrastructure**](workshop-zero-trust-infrastructure), protecting multicloud and hybrid resources, including compute and storage. - [**SecOps workshop pillar**](workshop-zero-trust-security-operations), providing threat protection, detection, and response across the business. - [**DevSecOps workshop pillar**](https://microsoft.github.io/zerotrustassessment/docs/category/devsecops), focusing on Development Security by integrating security into development practices and delivery pipelines. - [**AI**](workshop-zero-trust-ai-security), focusing on security for AI models and datasets. |

Note

Most workshop pillars correspond directly to [technologies](deploy/overview) defined in SAF. The SecOps and DevSecOps workshop pillars instead correspond to the SAF [SecOps](security-adoption-discipline-security-operations) and [Development Security](security-adoption-discipline-development-security) disciplines.

## How is the Workshop run?

The Workshop can be run as follows:

- By Microsoft or a partner for an expert-led engagement.
- In self-service mode, using Microsoft workshop guidance accompanied by the assessment tool.

## How is a Workshop structured?

Typically a Workshop focuses on four phases, with repeating cycles per workshop pillar.

When run as a [formal engagement](https://microsoft.github.io/zerotrustassessment/docs/workshop-guidance/delivery-guide#engagement-model) the Workshop runs as follows:

| **Phase** | **Details** | **Outcome** |
| --- | --- | --- |
| **Phase 1 - Kickoff/Orientation** | Initial scoping call to introduce Zero Trust principles and Microsoft Zero Trust architecture, clarify scope, context and goals, and understand assessment logistics and prerequisites. | Workshop engagement is clear to all stakeholders. Logistics are in place. |
| **Phase 2 - Assessment (optional)** | [Run the Zero Trust assessment tool](/en-us/security/zero-trust/assessment/get-started) to capture current baseline posture. Walk through assessment findings. | Findings are clearly understood and gaps are identified. |
| **Phase 3 - Roadmap** | Define a with a customized and concrete deployment plan based on a baseline adoption roadmap. | Customer has a tailed adoption roadmap for Zero Trust security. |
| **Phase 4 Closeout** | Gather feedback | Identify additional workshop pillar sessions. |

Learn more about [Workshop delivery](https://microsoft.github.io/zerotrustassessment/docs/workshop-guidance/delivery-guide).

## Who's the Workshop intended for?

The Workshop is intended for a variety of stakeholders. Attendance at workshop pillar sessions is recommended for CISOs and IT Directors where possible.

- **Zero Trust/security strategy owners**: People responsible for the organizational security strategy, such as the CISO, security architects, and IT managers leading cloud and modernization initiatives.
- **Pillar owners**: Zero Trust workshop pillars span multiple organizational teams. Pillar owners should participate, including:
    - Identity - IAM teams, SecOps team, Devices/Endpoint team, ID governance team, enterprise app developers.
    - Devices - Mobile device management architect/admin, security architect/ops, conditional access admin, governance and risk team.
    - Data - Information protection architect, Compliance officer/admin, platform admins focused on data security (Exchange, Sharepoint etc.)
    - Infrastructure, Apps - Infrastructure security teams, SecOps team, Endpoint security team, Compliance/policy team, app development team, network admin team.
    - Networking - IAM team, network ops team, SecOps team, devices/endpoints team, app/workload stakeholders.
    - SecOps workshop pillar - Security team decision makers and specialists, including security architects, analysts, engineers, and SIEM administrators.
    - DevSecOps workshop pillar - Developer and engineering leads, application security teams, and DevOps platform owners.
- **Decision makers/Budget stakeholders**: With focus on the roadmap strategy - CTO, CIO, business app owners.
- **Risk program owners**: Enterprise risk managers, governance and compliance leaders, data protection officers, specific business risk owners.
- **Cross-functional staff**: People who operate systems across the business - infrastructure/network owners, cloud engineers, security engineers, helpdesk leads.

## How is the Workshop maintained?

The Workshop is maintained and regularly updated by Microsoft on GitHub as a community-style resource. It's provided "as-is" with best effort, and isn't formally supported via Microsoft support. For questions on the preview Zero Trust Assessment tool, [raise an issue on the assessment github page](https://github.com/microsoft/zerotrustassessment/issues).
