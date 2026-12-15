---
source: https://learn.microsoft.com/windows-365/agents/security-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2/BLYBZD0ndueZkPJf0/qqmbOE4="
last_modified: Fri, 04 Dec 2026 09:31:59 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/agents/security-overview
sha256: 772bedba9c35c1e4c59ba30b426d1f7db47a50c18dc98d85ee300c4d8bd0ecbb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Security overview of Windows 365 for Agents

Windows 365 for Agents is built on a security-first architecture. Every layer from identity and authentication to threat protection, data governance, and auditability is designed to enforce Zero Trust principles across agent workloads. This page provides a security overview of Windows 365 for Agents.

Each Cloud PC for Agents is Microsoft Entra-joined and Microsoft Intune-enrolled, which gives agents a managed identity and device posture from day one. Exposed as an MCP tool within [Microsoft Agent 365](https://www.microsoft.com/microsoft-agent-365), Windows 365 for Agents inherits the platform's security and audit trail, with [Microsoft Defender](/en-us/defender-xdr/security-for-ai/ai-agent-inventory) providing threat protection and [Microsoft Purview](/en-us/purview/ai-agents) delivering data governance and compliance visibility across every agent action.

## Security pillars at a glance

The security model for Windows 365 for Agents is organized around five pillars. Each pillar addresses a distinct dimension of the Zero Trust framework applied to agent workloads.

| Pillar | What it does | Learn more |
| --- | --- | --- |
| Identity | Agents use a dedicated Microsoft Entra agent user account, separate from human users. Identity is bound to the session, not the device. Microsoft Entra provides a unified identity and policy control plane across agents, Cloud PCs, and sessions. | [Identity and security: secure by design](identity-security) |
| Authentication | Token-based authentication is cryptographically bound to the device. Sessions are authenticated on every connection, with continuous verification throughout the session lifecycle by using identity and context signals. | [Agent authentication model](agent-authentication-model) |
| Threat protection | Microsoft Defender for Endpoint can run on the Cloud PC, providing real-time detection, Advanced Hunting visibility, Defender for Cloud Apps monitoring, and just-in-time controls based on real-time risk signals. | [Threat protection with Microsoft Defender](threat-protection-defender) |
| Data governance | Microsoft Purview extends endpoint data loss prevention (DLP), data security posture management (DSPM) for AI, and Activity Explorer to agent workloads, which ensures that sensitive data is governed consistently whether accessed by users or agents. | [Data governance with Microsoft Purview](data-governance-purview) |
| Security Baseline | The Windows 365 for Agents Security Baseline provides a recommended set of Microsoft Intune security settings tailored for W365 for Agent Cloud PCs. It helps organizations quickly establish a consistent security posture while allowing administrators to customize settings to meet their business and compliance requirements. | [Security Baseline](/en-us/windows-365/agents/windows365foragentssecuritybaseline) |
| Network Security | Global Secure Access (GSA) extends network security to agent Cloud PCs by routing internet traffic through admin-defined profiles. GSA monitors web traffic and helps protect agent sessions with web filtering and threat blocking. | [Network security with Global Secure Access (GSA)](/en-us/windows-365/agents/network-security-globalsecureaccess) |
| On-premises resource access | Agents can access supported applications and resources on your organization’s private network from a Windows 365 for Agents Cloud PC. Configure a secure network connection and grant each agent only the access it needs | [Set up on-premises resource access for agent users](/en-us/windows-365/agents/onpremise-access-agents) |
| Auditability | Agent 365 provides centralized governance and auditability. Every interaction is captured and correlated across identity, access, and actions. Security teams can trace activity from the originating user request through the agent's execution and resulting actions. | [Governance and auditability](governance-auditability) |

## Zero Trust principles for agent workloads

Windows 365 for Agents applies Zero Trust principles to every agent session. Zero Trust assumes no implicit trust; every request is validated by using identity, device, and policy signals, regardless of where the request originates or what resource it accesses.

| Principle | How it applies to Windows 365 for Agents |
| --- | --- |
| Verify explicitly | Every agent session is authenticated through Microsoft Entra with token-based, device-bound credentials. Conditional Access evaluates identity and context, and allows agent access only from compliant devices. |
| Use least-privilege access | Resource access is explicitly assigned to each agent identity. Pool assignment in Intune determines which agent identities can acquire Cloud PCs. Downstream policies define what agents can do after they connect. Conditional Access policies can explicitly block agent identities from accessing resources. |
| Assume breach | Cloud PCs are stateless and reset after every agent session, which ensures that no credentials persist and no trust carries across workloads. Each session runs in a dedicated, isolated environment. Microsoft Defender provides continuous threat detection, and Microsoft Purview monitors data access. |

## How security spans the agent lifecycle

Security controls are woven into every phase of the agent session lifecycle. From the moment a Cloud PC is provisioned to the moment it is reset and returned to the pool, identity, policy, and protection are continuously enforced.

| Lifecycle phase | What happens | Security controls |
| --- | --- | --- |
| Prepare | Pools of Cloud PCs are provisioned, configured, and made available for agent use. | IT admins define pools with images, regions, and size. Each Cloud PC is Microsoft Entra-joined and Intune-enrolled. The Microsoft Defender for Endpoint sensor can be deployed. |
| Acquire | A Cloud PC is reserved for a specific caller and session. | Pool assignment determines which agent identities are authorized. |
| Connect | An authenticated session is established, and capabilities become available. | Microsoft Entra issues and validates tokens. Conditional Access evaluates identity, device, and policy signals. Tokens are cryptographically bound to the device. |
| Act | The agent operates the Cloud PC, with optional human observation. | Intune device security policies are enforced by Windows and Microsoft Edge to protect the Cloud PC environment, while Microsoft Entra Conditional Access safeguards resource access. Microsoft Defender provides real-time monitoring, Microsoft Purview governs data, and all actions are fully audited and attributed. |
| Release | The session ends, the Cloud PC is reset, and capacity returns to the pool. | All credentials and tokens are destroyed. The Cloud PC returns to its provisioned baseline. Audit logs are finalized. |
