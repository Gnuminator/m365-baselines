---
source: https://learn.microsoft.com/windows-365/agents/architecture-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "6jNj6WBMD81E5IM8y4fR3lizhoQ="
last_modified: Fri, 04 Dec 2026 08:57:40 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/agents/architecture-overview
sha256: b86141e9a2d765dd955240a6f706983d221ba4f8fd3a144fb57150aed9932616
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Architecture overview

The Windows 365 for Agents architecture provides a unified platform that supports two primary interaction models:

- **Human users** who work interactively with Cloud PCs through a chat-based experience.
- **Agentic applications** (such as Microsoft Copilot Studio (MCS), Project Opal, and Manus) that autonomously create, claim, and operate Cloud PCs on behalf of users or workflows.

IT administrators and agent makers configure and manage the underlying Cloud PC pool, while end users and agents access Cloud PCs on demand.

## Core components

The platform is organized into four cooperating subsystems. Each subsystem owns a distinct stage of the Cloud PC for Agents lifecycle.

### Computer-Create: provisioning

Computer-Create is responsible for creating and maintaining the [Cloud PC agent pool](cloud-pc-agent-pools). It's the control plane that IT admins and agent makers interact with.

Key elements:

- **Graph API, Microsoft Intune admin portal, Microsoft Admin Center**: Administrative surfaces for configuration, policy, and chargeback.
- **Cloud PC pools**: A collection of provisioned Cloud PCs for Agents.
- **Enterprise device provisioning**: The same process used for Windows 365 Enterprise provisioning handles Microsoft Entra and Intune enrollment for each Cloud PC for Agents.
- **Scalable, [Hosted on behalf of](/en-us/windows-365/enterprise/architecture#hosted-on-behalf-of-architecture)**: The infrastructure fabric that provisions compute cost-efficiently at scale.
- **Virtual machines (Windows)**: The end workloads. Each VM runs an **on-box CUA client** that enables agentic control.

### Computer-Get: assignment

Computer-Get brokers available Cloud PCs from the pool to the caller that needs one.

Key elements:

- **MCP server**: Exposes Cloud PC acquisition capabilities through the Model Context Protocol (MCP), making them callable by agents.
- **Check-out / check-in**: Reserves a Cloud PC for a session and returns it to the pool when the session ends.
- **Agentic cloud assignment**: Matches requests to the optimal Cloud PC based on capability, region, and availability.

### Computer-Do: actions

Computer-Do executes commands on an assigned Cloud PC. It's the plane through which agents drive the operating system.

Key elements:

- **MCP server**: Exposes the action API (click, type, navigate, run) to orchestrators.
- **Relay and protocol**: Transports action requests from the agent to the on-box CUA client running inside the target Cloud PC.

### Computer-See & Computer-Take Control: access and control

Computer-See & Computer-Take Control delivers the interactive pixel and device experience to humans.

Key elements:

- **IC3 media**: Real-time media stack for audio, video, and peripheral redirection.

## Agent access to on-premises resources

Agents can use a Windows 365 for Agents Cloud PC to work with supported applications and resources on an organization’s private network. This is useful when a workflow involves an internal application or data source that the agent cannot access through an API.

Access has three distinct parts. [Microsoft Entra Private Access](https://www.microsoft.com/en-us/security/business/identity-access/microsoft-entra-private-access) provides a network path from the Cloud PC to a configured private application. For applications that use Kerberos, [Microsoft Entra Kerberos](/en-us/entra/identity/authentication/kerberos) enables the agent user to authenticate with its Microsoft Entra identity. The application then uses its existing permissions and the agent user’s authorized group membership to determine what the agent can access.

For prerequisites and configuration, see **[On-premises resource access for agent users](/en-us/windows-365/agents/onpremise-access-agents)**

## Entry points

- **Chat UX**: The human-facing entry point. A user converses with the system and is connected to a live Cloud PC session through Computer-See & Computer-Take Control.
- **Agentic app**: A host that contains a **model** and an **orchestrator**. The orchestrator calls Computer-Get to claim a Cloud PC and Computer-Do to operate it.
- **IT admin and agent makers**: Administrative entry point into Computer-Create for pool configuration and lifecycle management.
