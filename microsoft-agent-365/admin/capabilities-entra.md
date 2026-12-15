---
source: https://learn.microsoft.com/microsoft-agent-365/admin/capabilities-entra
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "I/ZLGkgoH7Rq0bxbieafb1m/E5c="
last_modified: Fri, 04 Dec 2026 06:47:50 GMT
learn_updated_at: 2026-08-04T01:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-agent-365/admin/capabilities-entra
sha256: 202c00ad69fcb85caf3526f5753c6e0f603be656711e7313e2db5ed069b8dd86
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Protect agent identities with Microsoft Entra

[Microsoft Entra Agent ID](/en-us/entra/agent-id/identity-professional/microsoft-entra-agent-identities-for-ai-agents) provides the identity platform capabilities for [Microsoft Agent 365](/en-us/microsoft-agent-365/), enabling organizations to securely manage AI agents throughout their lifecycle. With Microsoft Entra Agent ID, you can control their access to resources and monitor their activities within your organization's security and compliance framework.

## Manage AI agents at scale

Building on Agent 365 as the unified registry for agent visibility, Microsoft Entra Agent ID enables customers to manage AI agents at scale by providing a dedicated identity and access management foundation. Agents discovered through Agent 365 can be assigned a first‑class identity in Entra Agent ID, allowing organizations to apply consistent authentication, authorization, lifecycle management, and policy enforcement as agents grow in number and capability. This separation of concerns lets Agent 365 focus on discovering and inventorying all agents, while Entra Agent ID enables customers to manage agents at scale with the right identities, permissions, and protections required for enterprise deployment. For more information, see [Agent Registry convergence with Microsoft Agent 365](/en-us/entra/agent-id/identity-platform/agent-registry-convergence).

## Govern agent identities and lifecycle

With Microsoft Entra Agent ID you can manage agents in much the same way you would any identity in your tenant. Now you can ensure agents have a responsible person providing oversight throughout the agent lifecycle and an agent's access doesn't persist longer than needed.

[Microsoft Entra ID governance for agents](/en-us/entra/id-governance/agent-id-governance-overview) provides:

- Agent sponsorship and ownership capabilities for effective agent governance.
- [Agent lifecycle workflows](/en-us/entra/id-governance/agent-sponsor-tasks) so that an agent doesn't have access to resources for longer than needed.

## Protect agent access to resources

As the scope, volume, and ecosystems of agents continues to grow, so does the need to secure what those agents can access. Microsoft Entra Agent ID provides those guardrails and best practices by extending [Zero Trust principles](/en-us/security/zero-trust/zero-trust-overview) to agents. You can enforce least-privilege access by only giving agents access rights to the apps and resources they need to complete their tasks. With Microsoft Entra Agent ID, you can:

- Protect access to resources with [Conditional Access for agents](/en-us/entra/identity/conditional-access/agent-id).
- Create policies that apply to agent identities, target agent resources, and trigger based on agent risk.
- Automatically detect and respond to risky agent identity behavior, such as accessing unfamiliar resources or making a high number of sign-in attempts, with [Microsoft Entra ID protection for agents](/en-us/entra/id-protection/concept-risky-agents).
- Apply network-level controls to agents created in Microsoft Copilot Studio with capabilities of Microsoft Entra Agent ID. For more information, see [Learn about Secure Web And AI Gateway for Microsoft Copilot Studio agents](/en-us/entra/global-secure-access/concept-secure-web-ai-gateway-agents).
- Apply web content filtering, threat intelligence filtering, and network file filtering to agent traffic.

## Microsoft Entra agent identity platform capabilities

Build a complete identity and authorization solution for your AI agents with the [Microsoft Entra agent identity platform](/en-us/entra/agent-id/identity-platform/what-is-agent-id-platform). This framework provides authentication, authorization, integration, and interoperability capabilities to solve the unique challenges of AI agents operating in enterprise environments.

- Configure secure and standard authentication for application-only and delegated access scenarios.
- Integrate with the platform using robust SDKs and APIs.
