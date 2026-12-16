---
source: https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/identity/baseline-identity
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "CvfwKiVER6ComMyISDO02jYPHUk="
last_modified: Fri, 11 Dec 2026 12:59:52 GMT
learn_updated_at: 2026-12-10T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/education/guide/2-baseline/identity/baseline-identity
sha256: ef1f947cd4a56960ace1b6551163592727b1011b992163a93770fbe45ce7272e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 1 - Understand Identity definitions - M365 Education

![](../../images/pillars/icon-identity.png)

![](../../images/sections/baselinesm.png)

After you created a tenant, populated it with users, and configured the domains, you're ready to configure the core identity services.

This article covers identity baseline configurations and best practices for education customers using Microsoft 365.

**Baseline Overview:** The identity baseline configuration focuses on advanced configuration of users, identity security, groups of various types, and identity related tenant configurations. All configurations within this baseline are available to every Education (EDU) verified tenant, for free, and within the A1 license entitlement.

## Prerequisites

![](../../images/license/a1.png) Microsoft 365 A1 for devices

![](../../images/products/entraid.png) Microsoft Entra ID - Basic

## Roles and responsibilities

- IT Admin
- Identity Admin
- EXO Admin
- OneDrive Admin
- SharePoint Admin

## Types of identity management systems (IdM) or Identity and access management systems (IAM)

| **System** | **Description** | **Examples** |
| --- | --- | --- |
| **Centralized Identity Management** | All user identities are stored in a central location, or single "source of truth." | Microsoft Entra ID Directory, LDAP, Lightweight Directory Access Protocol, Okta, Ping Identity, Zluri |
| **Decentralized Identity Management** | Decentralized identity management employs a distributed network to store and manage user identities. | Self-Sovereign Identity (SSI) for individuals, Decentralized Finance (DEFI), Identification Verification for Digital Onboarding, Healthcare Identity Management, Supply Chain Management, Voting and Elections, Access Control and Authentication, Digital Notarization |
| **Federated Identity Management** | Allows users to access resources across different organizations or domains using a single set of credentials. | Microsoft Active Directory Federated Service (ADFS), Microsoft Entra ID Federation, Okta, Google Cloud Identity, OneLogin |
| **Privileged Access Management (PAM)** | Focuses on managing privileged accounts and their access to critical systems. | Human Privileged accounts (Super Users, Local Admins), Non-Human Accounts (Application and Service Accounts, Secure Socket Shell), Privileged Levels, and Rights (Read, Write, Execute, Modify, Delete, Create, and Administrative Rights), Just-in-Time Access, Compliance and Reporting, Automating User Lifecycle, Monitoring, and Recording |
| **Customer Identity and Access Management (CIAM)** | Handles customer identities, registrations, authentication, and authorization for services such as online banking or e-commerce. | Preventing Fraudulent Activity, Amazon, Social Media Platforms (Facebook, X), Healthcare Portals, E-Commerce Platforms |
| **API Access Management** | Focuses on securing APIs (Application Programming Interfaces). It ensures proper authentication and authorization for API customers. | Okta API Access Management, Azure API Management, Custom Authorization Servers |
| **Web Access Management (WAM)** | Controls users access to web applications. They handle authentication, authorization, and sessions management for web-based services. | CA Technologies SiteMinder, Oblix Access Manager |
