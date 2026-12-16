---
source: https://learn.microsoft.com/security/zero-trust/sfi/secure-all-tenants-resources
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ANmbTO/xX4MJ1vBL2Yq1aKpegoc="
last_modified: Fri, 04 Dec 2026 08:56:31 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/sfi/secure-all-tenants-resources
sha256: cda0a8db89a325a9e09613a56abb1c52430adc485dcc52b4ddefb1eb555cd03c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Secure all tenants and their resources - Microsoft Secure Future Initiative

**Pillar name: Protect tenants and isolate production systems** **Pattern name: Secure all tenants and their resources**

To reduce the security risks of untracked tenants and lack of visbility, Microsoft has implemented the Secure all tenants and their resources pattern. This ensures comprehensive governance and security across all tenants, aligning with Zero Trust principles.

## Context and problem

The first step in tenant security is discovery. Without a complete inventory, security and governance cannot succeed. Many organizations lack visibility into active, legacy, and shadow tenants, leaving untracked environments vulnerable to exploitation.

Microsoft has invested heavily in identifying and cataloging all tenants across its environments. This includes production, productivity/test, and ephemeral tenants. Without robust discovery and lifecycle governance, even seemingly low-risk tenants can become shadow infrastructure—unmonitored, unpatched, and exploitable as pivot points for attackers.

**Key risks include:**

- Lateral movement from non-production into production tenants.
- Stale or inactive tenants with no security baselines or lifecycle controls.
- Shared secrets and misconfigurations enabling credential reuse across tenants.

## Solution

As part of the Secure Future Initiative (SFI), Microsoft implemented the secure all tenants and their resources objective by enforcing tenant baselines, governing lifecycle management, and standardizing protections across its cloud environments.

Microsoft's approach includes:

- **Security baselines**: Preconfigured tenant security templates to ensure consistency and accelerate hardening.
- **Tenant classification and lifecycle governance**: Categorizing tenants by purpose (production, productivity, auxiliary, ephemeral) and applying default controls accordingly.
- **Conditional Access enforcement**: Governing authentication and authorization at scale, including ephemeral tenants and unmanaged accounts.
- **Secure Admin Workstations (SAWs)**: Hardware-isolated devices separating privileged from productivity access.
- **Monitoring and analytics:** Centralized security data via audit logs, Microsoft Secure Score, and Defender integration.
- **Secret management and credential isolation**: Preventing shared secrets between tenants and enforcing phishing-resistant MFA.
- **Lateral movement prevention:** Prevented lateral movement by isolating production vs. non-production tenants.
- **Legacy and inactive tenants:** Decommissioned legacy and inactive tenants via lifecycle audits.
- **Posture visibility:** Improved posture visibility with Secure Score across the tenant fleet.
- **Tenant sprawl:** Reduced tenant sprawl and enforced strict controls on new tenant creation.

These steps ensure all tenants—regardless of purpose or origin—are visible, governed, and protected in line with Zero Trust principles.

## Guidance

Organizations can adopt a similar pattern using the following actionable practices:

| Use case | Recommended action | Resource |
| --- | --- | --- |
| Baseline security controls | Apply Microsoft security defaults across all tenants, then extend with Microsoft 365 Lighthouse baselines for enterprise-scale hardening. | - [Configure Security Defaults for Microsoft Entra ID](/en-us/entra/fundamentals/security-defaults)<br>- [Overview of using Microsoft 365 Lighthouse baselines to deploy standard tenant configurations](/en-us/microsoft-365/lighthouse/m365-lighthouse-deploy-standard-tenant-configurations-overview)<br>- [Architecture strategies for establishing a security baseline](/en-us/azure/well-architected/security/establish-baseline) |
| Conditional Access | - Deploy baseline Conditional Access (CA) policies: block legacy authentication, require MFA for all users, and enforce device compliance for privileged roles.<br>- Expand with risk-based and location-aware policies. | - [Conditional Access policy templates – Microsoft Entra ID](/en-us/entra/identity/conditional-access/concept-conditional-access-policy-common?tabs=secure-foundation)<br>- [Plan your Microsoft Entra Conditional Access deployment](/en-us/entra/identity/conditional-access/plan-conditional-access) [Best practices to secure with Microsoft Entra ID](/en-us/entra/architecture/secure-best-practices) |
| Privileged access management | Use Privileged Identity Management (PIM) for just-in-time (JIT) and just-enough-access (JEA) to minimize standing admin privileges. | - [Plan a Privileged Identity Management deployment](/en-us/entra/id-governance/privileged-identity-management/pim-deployment-plan)<br>- [Activate Microsoft Entra roles in PIM – Microsoft Entra ID Governance](/en-us/entra/id-governance/privileged-identity-management/pim-how-to-activate-role) |
| Tenant isolation | - Separate production and non-production tenants.<br>- Eliminate shared admin accounts and app registrations across environments.<br>- Apply distinct Conditional Access baselines per tenant type. | - [Resource isolation with multiple tenants to secure with Microsoft Entra ID](/en-us/entra/architecture/secure-multiple-tenants)<br>- [Restrict cross-tenant inbound and outbound access – Power Platform](/en-us/power-platform/admin/cross-tenant-restrictions?tabs=new) |
| Monitoring and threat detection | - Combine Microsoft Defender for Identity (on-premises AD signals) with Microsoft Entra ID Protection (cloud-based risk signals).<br>- Centralize monitoring to detect lateral movement, token theft, and abnormal sign-in behavior. | - [Microsoft Defender for Identity deployment overview](/en-us/defender-for-identity/deploy/deploy-defender-identity)<br>- [What is Microsoft Entra ID Protection?](/en-us/entra/id-protection/overview-identity-protection)<br>- [What are risk detections? – Microsoft Entra ID Protection](/en-us/entra/id-protection/concept-identity-protection-risks) |

## Benefits

- **Standardized hardening:** Security baselines ensure all tenants meet minimum protection thresholds.
- **Reduced attack surface:** Legacy, shadow, and unused tenants are systematically retired.
- **Improved governance:** Central inventory and classification support continuous compliance and oversight.
- **Controlled access:** Conditional Access, role-based access control (RBAC), and multifactor authentication (MFA) protect identities and limit external sharing risks.
- **Enhanced detection and response:** Integrated security data and logs provide visibility across all tenants.

## Trade-offs

Implementing this approach requires:

- Establishing centralized ownership of tenant lifecycle policies.
- Investment in automation (default policy application, expiration workflows).
- Possible re-architecture of access models (e.g., separating prod/non-prod). SAW adoption introduces initial device complexity and cost.
- Training and enforcement needed to eliminate shadow tenants and credential reuse.

## Key success factors

To track success, measure the following:

- Percentage of tenants with enforced security baselines
- Number of legacy or shadow tenants decommissioned
- Coverage of centralized inventory and compliance reporting
- Percentage of identities with MFA enabled
- Secure Score improvement across Microsoft Secure Score metrics
- Volume of blocked legacy authentication attempts or unauthorized sharing events

## Summary

Securing all tenants and their resources is foundational to Microsoft's SFI pillars: **Secure by Design, Secure by Default, and Secure Operations.**

With baseline policies, lifecycle governance, and continuous oversight, organizations can reduce risk, enforce consistent protections, and prevent shadow infrastructure from undermining security. At scale, this ensures every identity, access point, and tenant is secured by design.
