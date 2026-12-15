---
source: https://learn.microsoft.com/microsoft-agent-365/connect-existing-agents
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "AbZRq2sAPvawlBHaDQ2Fd8T/7ZE="
last_modified: Tue, 08 Dec 2026 07:27:25 GMT
learn_updated_at: 2026-12-08T07:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-agent-365/connect-existing-agents
sha256: 9f0a9fe5d9c032a924fbd3e5611f0aa587366ba65d76412280abdaaa5d1223ec
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connect existing agents to Microsoft Agent 365

As AI agents built on diverse platforms, frameworks, and runtimes proliferate across the enterprise, organizations need a unified way to govern, secure, and observe them all. Whether your agents originate from open-source frameworks, third-party SaaS platforms, or custom in-house development, Microsoft Agent 365 provides a single control plane to bring them under consistent management.

Agents you build with Microsoft Foundry, Microsoft Copilot Studio, and Agent Builder in Microsoft Copilot are automatically integrated with Microsoft Agent 365. For your existing agents built outside of the Microsoft ecosystem, this guide summarizes the steps to onboard your custom-built agents to the Agent 365 control plane.

## Sync external agents to the registry

If you have agents built with external platforms such as Amazon Bedrock or Google Vertex AI, you can synchronize them into the Microsoft Agent 365 agent registry for centralized visibility and governance. To get started, see [Connected platforms in Microsoft Agent 365](admin/connected-platforms).

## Integrate agents with Agent 365 SDK

Agents built outside the Microsoft ecosystem can use the [Agent 365 SDK](developer/agent-365-sdk) for identity, notifications, security, and governed access to Microsoft 365 data. Use [Microsoft OpenTelemetry](developer/microsoft-opentelemetry) for observability.

## Apply policies and access controls

Once your agents are registered and integrated with Agent 365, you can apply policies and access controls to ensure that they operate within the guardrails defined by your organization's security and compliance requirements. This includes configuring role-based access, data access policies, and other governance controls that enforce how agents interact with Microsoft 365 data and services. To get started, see [Agent tenant settings](admin/agent-settings).

## Manage agent tooling

Using the Agent 365 CLI, you can discover, connect, and authenticate MCP tools directly in your AI agent workflows, then test and validate behavior with built-in tracing. [Understand MCP server options in Agent 365](tooling-servers-overview) explains the Microsoft-hosted and custom server options that might be available to your organization.

To get started, see [Add and manage tools](developer/tooling).

## Apply best practices for security and governance

Microsoft Agent 365 provides a set of security and governance capabilities that help ensure your agents operate in a secure, compliant, and auditable manner. This includes integration with Microsoft Purview for data protection and auditing, Microsoft Defender for threat detection and response, and Entra Agent ID for identity and authentication management. To get started with best practices for securing and governing your agents, see [Security for AI](/en-us/security/security-for-ai/).
