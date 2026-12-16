---
source: https://learn.microsoft.com/security/zero-trust/sfi/eliminate-identity-lateral-movement
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "B/IFXcHG0RRyTYUj7eGfc9YpWis="
last_modified: Fri, 04 Dec 2026 08:56:29 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/sfi/eliminate-identity-lateral-movement
sha256: a49cdbf9fbb4aecf888a9cc8d3a1d5c343c99e7c5402ac844510f9b5b5585856
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Eliminate identity lateral movement – Zero Trust

**Pillar name: Protect tenants and isolate production systems** **Pattern name: Eliminate identity lateral movement**

Eliminate identity lateral movement is a core focus of the protect tenants and isolate production systems pillar of the Secure Future Initiative (SFI). This pillar focuses on minimizing the potential impact of security incidents through strong tenant isolation, segmentation, and attack surface reduction.

## Context and problem

Identity lateral movement is a tactic threat actors use to exploit compromised credentials to pivot across systems and elevate privileges. Unlike brute-force attacks or malware-based exploits, identity-based lateral movement can blend in with legitimate user behavior, making it difficult to detect and even harder to stop without strong access to governance.

Recent attacks—such as the Midnight Blizzard—demonstrated how lateral movement can be enabled through overlooked accounts, external guest access, or pivot points created by multitenant Entra applications. These scenarios bypass traditional defenses and allow threat actors to move across organizational boundaries.

Once inside, attackers often:

- Target privileged accounts to escalate access
- Move between tenants or services using shared credentials
- Abuse application permissions or misconfigured roles
- Remain undetected by mimicking normal tenant behavior

## Solution

Combined, the following efforts prevent compromised accounts or applications from becoming springboards for lateral movement within or between tenants:

- Creating a tenant layering standard that allows Microsoft to categorize tenants into layers and define the valid direction for service principal creation.
- Moving customer support workflows and scenarios into a dedicated tenant to reduce the risk of lateral movement.
- Moving off legacy authentication protocols and instead enforce phishing-resistant MFA for all users, including guest accounts.
- Segmenting access by device compliance, location, and risk level using conditional access policies.
- Enforcing least privilege with role-based access controls (RBAC) and time-bound role assignment.
- Replacing password-based application credentials with managed identities and secure key storage.
- Blocking all but explicitly approved external guest user authentication requests to sensitive Entra applications.

## Guidance

Organizations can adopt a similar pattern using the following actionable practices:

| Use case | Recommended action | Resource |
| --- | --- | --- |
| Strengthen authentication | - Require phishing-resistant MFA for all users, including guests<br>- Block legacy authentication and enforce Conditional Access policies<br>- Monitor the dark web for credential leaks and enforce password hygiene for users | [Microsoft Entra Conditional Access documentation](/en-us/entra/identity/conditional-access/) |
| Control privileged access | - Use Microsoft Entra Privileged Identity Management (PIM) to enforce just-in-time and just-enough access<br>- Implement Secure Admin Workstations (SAWs) to separate admin activity from daily use<br>- Limit admin roles to specific apps, groups, or tenants using Restricted Management Administrative Units (RMAU) | [What is Microsoft Entra Privileged Identity Management?](/en-us/entra/id-governance/privileged-identity-management/pim-configure) |
| Segment environments | - Separate production and non-production environments at the tenant and device level<br>- Apply network segmentation in Azure using VNets, subnets, and Network Security Groups (NSGs)<br>- Enforce identity context–based policies for resource access | [Azure network security groups overview](/en-us/azure/virtual-network/network-security-groups-overview) |
| Mitigate pivot points | - Prefer single-tenant app registrations when cross-tenant access is unnecessary<br>- Review and restrict access for multitenant applications and service principals<br>- Disable Entra All Users group and apply Access Reviews to clean up guest accounts | - [What are access reviews?](/en-us/entra/id-governance/access-reviews-overview)<br>- [Microsoft Entra ID Governance documentation](/en-us/entra/id-governance/) |
| Monitor and detect movement | - Use Microsoft Sentinel to detect anomalous privilege escalation, file access, or identity behavior<br>- Integrate Entra ID risk signals and user behavior analytics for early threat detection<br>- Set up alerting for external app consents, dormant accounts, and sudden privilege changes | [Microsoft Sentinel documentation](/en-us/azure/sentinel/) |

## Outcomes

### Benefits

- **Reduced pivot paths:** Guest users and multitenant apps are tightly scoped and actively monitored.
- **Stronger privileged access management:** Admin accounts operate in secure contexts (e.g., Secure Admin Workstations).
- **Improved detection:** Identify and monitor behavioral anomalies and high-risk events.
- **Policy-driven control:** Conditional Access and identity governance tools enforce identity separation and activity boundaries.

### Trade-offs

Implementation requires:

- Coordination across multiple security and identity teams to apply Conditional Access and app controls
- Enforcement of stricter authentication policies, which impacted guest access and collaboration workflows
- Migration from legacy applications that use passwords or weak secrets
- Investment in governance tools to automate reviews and lifecycle management for applications, users, and guest access

## Key success factors

Monitor the following KPIs:

- Reduction in guest users with elevated or group access
- Number of active Conditional Access policies applied to applications and admin roles
- MFA coverage across all identity types
- Frequency of identity-related incident response events
- Percentage of privileged actions originating from secure, segmented devices
- Volume of cross-tenant authentication attempts blocked

## Summary

When threat actors can move laterally across the network, they can access sensitive digital assets, breach data, and disrupt operations. Using stolen credentials, they can elevate their privileges and manipulate backend systems for malicious purposes. This kind of lateral movement is difficult to detect because it looks like standard user behavior.
