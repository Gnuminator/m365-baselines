---
source: https://learn.microsoft.com/security/zero-trust/security-adoption-discipline-security-operations-roles
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "5GacZqgNYngGxLkw+ldIJsju6Zs="
last_modified: Fri, 04 Dec 2026 08:56:24 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/security-adoption-discipline-security-operations-roles
sha256: 8d8cdeaee1c3dd1b2768040e2d30e3b688cc1160ef3456d457c8cb981a5dcce7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand SecOps roles and operating models

As you develop a [Security Operations (SecOps) discipline](security-adoption-discipline-security-operations), use this article to define the job functions, execution model, and internal partnerships required for effective SecOps.

This guidance is part of the **Microsoft Security Adoption Framework (SAF)**. It describes durable SecOps job functions rather than prescribing an organizational chart or staffing hierarchy.

**SecOps** is the discipline for detecting, investigating, containing, and learning from active threats. A **security operations center (SOC)** is one organizational construct for executing SecOps functions; SecOps functions can also be distributed across teams, service providers, and other models.

## Define the operating model

SecOps outcomes depend on clear accountability, decision authority, effective execution, and strong collaboration with the teams that design, build, and operate the environment.

Define:

- **Accountability** for SecOps outcomes, operational effectiveness, and improvement.
- **Responsibility** for performing each job function and incident task.
- **Decision authority** for containment, business disruption, communications, recovery sequencing, and other material incident decisions.
- **Risk-acceptance authority** for residual risk and exceptions, assigned only to people with delegated authority.
- **Escalation paths** for decisions and work that exceed current authority, capacity, or expertise.

Job functions describe required work and outcomes. Assignment and execution can vary by organization. Assign functions across people, teams, service providers, AI agents, tools, and automation while preserving human accountability, decision authority, and oversight.

Common labels such as Tier 1, Tier 2, and Tier 3 describe one staffing pattern, not a required SecOps hierarchy. Route work by risk, complexity, context, expertise, and authority instead of assuming a fixed human escalation path.

The job-function names in this article align with the evolving role vocabulary in The Open Group Security Roles and Glossary Snapshot series. Adapt assignment and titles to the organization's needs.

[![Diagram showing durable SecOps job functions and their relationships.](media/security-adoption-discipline-operations-roles.png)](media/security-adoption-discipline-operations-roles.png#lightbox)

## Core SecOps job functions

| Job function | Primary outcome |
| --- | --- |
| **SecOps leadership** | Aligns SecOps to business risk, sustains the operating model, develops the workforce, and is accountable for operational effectiveness and improvement. |
| **Triage** | Validates and prioritizes detections, performs well-understood investigations and response actions, and routes work that requires additional context, expertise, or authority. |
| **Investigation** | Determines attack scope, impact, objectives, and persistence; coordinates complex containment and remediation; and produces learning for detections and controls. |
| **Threat hunting** | Uses hypotheses, intelligence, and analytics to find attacker activity that evaded existing detections and to expose visibility or control gaps. |
| **Detection engineering** | Designs, tests, tunes, and maintains detections and investigation procedures based on threat models, hunting, incidents, and operational feedback. |
| **SecOps platform and data engineering** | Delivers reliable SecOps platforms, telemetry pipelines, integrations, data quality, and automation that enable the other functions. |
| **Threat intelligence** | Converts internal and external threat information into decisions and actions for SecOps, security leadership, and partner teams. |
| **Incident coordination and management** | Coordinates technical and business response, maintains shared situational awareness, and routes decisions to people with the required authority. |
| **Attack simulation** | Tests readiness and controls through penetration testing, red teaming, purple teaming, technical exercises, and discussion-based exercises. |
| **Reverse engineering** | Analyzes malicious code, tools, and adversary techniques to improve investigations, detections, and defenses. |
| **Digital forensics** | Preserves and analyzes evidence using approved procedures and chain-of-custody practices when legal, regulatory, or investigative requirements apply. |

Organizations can combine several functions in one role or distribute one function across multiple teams. Keep the functions and intended outcomes explicit even when assignment changes.

## Coordinate the functions

Connect triage, investigation, and hunting with the engineering, intelligence, simulation, and specialist functions that improve detection and readiness. Use incident coordination to connect technical execution with business decisions, and use SecOps leadership to align priorities, capacity, accountability, and improvement to business risk.

During incidents, separate task execution from decision authority. Automation or an assigned responder can execute an approved action, but people with delegated authority remain accountable for decisions with material business, legal, safety, or risk consequences.

## Integrate key partners

SecOps depends on teams that understand and control the affected environment. Define partner responsibilities before incidents and use incident learning to improve the systems they design, build, operate, and govern.

### Technical engineering and operations

Identity, endpoint, network, infrastructure and platform, data and AI, OT, application, and service-management teams provide telemetry and system context; support investigation, containment, recovery, and validation; and implement sustainable fixes.

### Architecture

Enterprise, security, infrastructure, data, access, solution, and software architects define operational requirements and use incident findings to improve trust boundaries, attack-path resistance, resilience, and observability.

### Application and product development

Product and engineering teams provide application context, support investigation and remediation, generate security telemetry, preserve required evidence, and correct product weaknesses based on SecOps learning.

### Security Posture Management

Security Posture Management teams translate incident and threat findings into exposure-reduction priorities, improved baselines and preventive controls, and verified remediation.

### Strategy, governance, and organizational crisis functions

Security strategy and governance, legal, privacy, communications, business continuity, risk, and executive leadership define priorities, accountability, authority, and success measures; support major-incident decisions; and adjust strategy, investments, policies, and exercises based on operational evidence.

Create a closed improvement loop across these partners:

**Incident and threat learning → Security Posture Management → architecture → engineering and operations → strategy and priorities**
