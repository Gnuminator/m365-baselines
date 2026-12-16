---
source: https://learn.microsoft.com/copilot/plan/gov-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "1XE4sMGQv6dEAz4E0lVqt0ZqPq4="
last_modified: Fri, 04 Dec 2026 04:19:01 GMT
learn_updated_at: 2026-11-10T00:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/plan/gov-overview
sha256: c304cf0c3c78b5c51a1efbf3766ed6e94624ea39db10e826317e16290d10d706
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand Microsoft U.S. government cloud environments for Microsoft 365 and Microsoft Copilot

Microsoft provides dedicated government cloud environments to meet U.S. government requirements for security, compliance, and data handling. These environments are the result of a long-running evolution of Microsoft cloud architecture driven by increasing regulatory and sovereignty needs.

This article explains:

- How Microsoft government clouds evolved
- Why different government cloud environments exist
- When to use each environment
- How Microsoft 365 and Microsoft Copilot differ across government cloud subscriptions

## How Microsoft U.S. government clouds evolved

Microsoft 365 originated as **Office 365 Commercial**, internally referred to as a **public multitenant (Public MT)** environment. This model introduced the concept of a *tenant* as a security boundary, backed by a global directory service that later evolved into [Microsoft Entra ID](/en-us/entra/fundamentals/what-is-entra) (formerly Azure Active Directory).

As adoption increased, government customers and their partners and suppliers raised new requirements around:

- Data location
- Legal jurisdiction
- Access by screened personnel
- Compliance with U.S. government regulations

Meeting these requirements required more than policy controls. Over time, Microsoft introduced **progressively more isolated cloud environments**, each designed to support higher compliance and sovereignty needs.

This evolution ultimately led to the **U.S. Sovereign Cloud for Government**, which includes multiple Microsoft 365 government cloud environments rather than a single offering.

## Data residency vs. data sovereignty

A key principle underlying Microsoft government cloud environments is the distinction between **data residency** and **data sovereignty**:

- [Data residency](/en-us/microsoft-365/enterprise/m365-dr-what-is-data-residency) refers to where customer data is stored and processed.
- [Data sovereignty](/en-us/industry/sovereign-cloud/concepts/data-controls#what-is-data-sovereignty) refers to the legal, operational, and personnel controls that govern access to that data.

As compliance requirements increase, customers require not only U.S.-based data storage, but also stronger guarantees around operational isolation, access restrictions, and regulatory alignment. These needs directly influenced the design of GCC, GCC High, and DoD environments.

## Overview of Microsoft U.S. government cloud environments

Microsoft provides three primary Microsoft 365 government cloud environments:

| Environment | Description | Typical customers |
| --- | --- | --- |
| **GCC (Government Community Cloud)** | A dedicated environment with U.S. data residency and government-aligned compliance | Federal civilian agencies, state and local governments, contractors |
| **GCC High** | A more isolated environment designed for elevated compliance and sovereignty requirements | U.S. Defense agencies and contractors handling controlled Unclassified Information (CUI) |
| **DoD** | A highly restricted environment dedicated to the U.S. Department of Defense | DoD agencies and mission partners |

Each environment represents a different point along the sovereignty and isolation spectrum.

## When to use each U.S. government cloud environment

### Use GCC when:

- You require U.S.-only data residency
- You don't handle ITAR, DFARS-regulated CUI, or DoD mission data
- Your compliance requirements align with FedRAMP Moderate-level controls

### Use GCC High when:

- You handle Controlled Unclassified Information (CUI).
- Your contracts require FedRAMP High, DFARS, or ITAR/EAR compliance.
- You need stronger isolation from commercial cloud infrastructure.

### Use DoD when:

- You're part of, or directly support, the U.S. Department of Defense.
- Your workloads must meet DoD SRG Impact Level 5 requirements.
- You need the highest degree of operational isolation.

These distinctions reflect architectural decisions Microsoft made as we evolved our sovereign cloud offerings.

## How Microsoft 365 differs across U.S. government cloud environments

Microsoft 365 workloads are broadly consistent across environments, but differences exist due to isolation and compliance requirements:

- Feature availability might differ.
- Release timing typically lags behind commercial environments.
- Higher-isolation environments have more restricted third-party integrations.

These differences are an expected outcome of the architectural evolution that led to sovereign cloud environments, not a limitation of individual products.

For more information, see [Feature availability](/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot#feature-availability).

## Microsoft Copilot in U.S. government cloud environments

Microsoft Copilot is available in **GCC, GCC High, and DoD**, and operates entirely within the customer's U.S. government cloud tenant.

Key characteristics:

- Prompts, responses, and generated content stay in the government cloud.
- Copilot inherits the security and compliance controls of the underlying environment.
- Feature availability aligns with each environment's isolation and compliance boundaries.

As with other Microsoft 365 services, sovereign cloud requirements can delay the introduction of Copilot capabilities compared to commercial environments. See [Feature availability](/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot#feature-availability).

## Compliance and trust considerations

Microsoft U.S. government cloud environments are designed to align with applicable government standards and undergo regular third-party assessments. Customers are responsible for configuring Microsoft 365 and Microsoft Copilot to meet their specific regulatory obligations.

For a detailed comparison of compliance across environments, see [Tech Community Blog: Understanding Compliance Between Commercial, Government, DoD & Secret Offerings](https://techcommunity.microsoft.com/blog/publicsectorblog/understanding-compliance-between-commercial-government-dod--secret-offerings---j/4225436).

Also see [Data, Privacy, and Security for Microsoft Copilot](microsoft-365-copilot-privacy).
