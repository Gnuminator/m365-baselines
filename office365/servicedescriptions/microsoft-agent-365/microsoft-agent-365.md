---
source: https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "29fo69gaLjFkK16qwXVsbb1SjBo="
last_modified: Fri, 04 Dec 2026 03:52:29 GMT
learn_updated_at: 2026-11-25T06:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365
sha256: 2c527b85aed6aa9eb00ec9f48b3e7bef858609d837c85829cf13e2f7f597ba74
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Agent 365 - Service Descriptions

Microsoft Agent 365 is a Microsoft 365 service that provides a centralized control plane for AI agents. It enables organizations to discover, manage, govern, and secure agents across their environments. Agent 365 works with agents built on Microsoft platforms and with agents built or acquired from third‑party sources; and integrates with Microsoft 365 administration, identity, security, and compliance capabilities.

## Available plans

Microsoft Agent 365 is available as a stand-alone subscription for use with eligible Microsoft 365 subscriptions and is also included with Microsoft 365 E7.

For detailed plan information on subscriptions that enable users for Microsoft Agent 365, see the [Microsoft 365 Enterprise plan comparison](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/education/Modern-Work-Plan-Comparison-Enterprise.pdf), [Microsoft 365 Business plan comparison](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/education/Modern-Work-Plan-Comparison-SMB.pdf), and [Microsoft 365 Education plan comparison](https://www.microsoft.com/education/products/microsoft-365).

## Feature availability

Note

As of October 1, 2026 Microsoft Agent 365 meets all FedRAMP High controls reviewed by Microsoft's independent third-party assessor. Final authorization by Microsoft's accrediting agency is pending.

The following table describes core Agent 365 capabilities:

| Feature Description | Product Surface | Core capability included with Microsoft cloud subscription | Premium capability | GCC Availability |
| --- | --- | --- | --- | --- |
| Entra Agent ID provides secure identity and access of AI agents | Entra | Yes | Yes | Yes |
| Visibility into rich agent metadata, permissions and access, security and compliance (Agent Registry) | Microsoft 365 admin center | Yes | Yes | Yes |
| Synchronize 3P agents and agent metadata from external platforms not managed by Microsoft into the Agent 365 registry (Connected Platforms) | Microsoft 365 admin center | Yes | Yes | Yes |
| SDK for building agents that integrate with Agent 365 | Microsoft 365 admin center | Yes | Yes | No |
| View Microsoft, third-party and custom plugins, skills and MCP servers in one registry (Tools Registry) | Microsoft 365 admin center | Yes | Yes | No |
| Graph API provides access to agent registry, basic metadata and governance actions | Microsoft 365 admin center | No | Yes | No |
| View, deploy, block and govern agents across tenants (Multi-tenant management) | Microsoft 365 admin center | Yes | Yes | No |
| Basic usage insights for Microsoft Services (1P) agents (active users) in MAC agent usage report | Microsoft 365 admin center | Yes | Yes | Yes |
| Advanced usage insights for 1P agents across Agent Registry, Overview page and Agent Card (activity, sessions, exception rates, runtime) | Microsoft 365 admin center | Yes | Yes | Yes |
| Basic usage insights for Non-Microsoft Services (3P) agents (active users) in MAC agent usage report | Microsoft 365 admin center | No | Yes | Yes |
| Advanced usage insights for 3P agents across Agent Registry, Overview page and Agent Card | Microsoft 365 admin center | No | Yes | Yes |
| Visual representation of agent connections, usage, behavior and relationships across the tenant (Agent Map) | Microsoft 365 admin center | No | Yes | Yes |
| Access packages for agents to define scope of agent permissions | Entra | No | Yes | Yes |
| Built-in Entra ID Governance access packages and lifecycle workflows automate sponsor-driven workflows | Entra | No | Yes | Yes |
| Admin agent governance actions (publish, deploy, block, delete, approve, assign, reassign owner, pin, etc.) | Microsoft 365 admin center | Yes | Yes | Yes |
| Automate agent lifecycle actions using conditions-based rules | Microsoft 365 admin center | No | Yes | Yes |
| Control which tools (Plugins, Skills, Connectors, Microsoft MCP servers) Copilot and Microsoft platform agents can access tenant-wide | Microsoft 365 admin center | Yes | Yes | Yes |
| Policy templates to apply consistent security and compliance controls to agents | Microsoft 365 admin center | No | Yes | Yes |
| Audit logs of agent activities and eDiscovery (content search) of agent interactions for legal, regulatory and investigative needs | Purview | Yes | No | No |
| Data Lifecycle Management for agent-generated data and interactions | Purview | No | Yes | No |
| Detect and review non-compliant agent interactions; extend Compliance Manager to agents | Purview | No | Yes | No |
| Data Security Posture Management with AI Observability provides deep interaction visibility for agents | Purview | No | Yes | No |
| Extend Insider Risk Management to agents: detect anomalous and risky agent activities | Purview | No | Yes | No |
| Agents inherit and honor data sensitivity labels | Purview | No | Yes | No |
| Data loss prevention: block agents from accessing and sharing sensitive content | Purview | No | Yes | No |
| Conditional access and identity protection for agents (delegated access: extend user policies to agents) | Entra | No | Yes | Yes |
| Monitor and block malicious and non-compliant network traffic for agents on user devices and Copilot Studio agents (SASE) | Entra | No | Yes | No |
| Policy to require device compliance for agents' Entra Conditional Access protection | Intune | No | Yes | Yes |
| Automatic Intune enrollment for Windows 365 for Agent endpoints for continuous policy enforcement | Intune | No | Yes | No |
| Block the most common ways OpenClaw runs on Windows managed devices with Intune policies | Intune | Yes¹ | Yes¹ | No |
| Sync shadow AI endpoint agents discovered by Microsoft Defender | Defender | Yes¹ | Yes¹ | No |
| Identify and remediate agent misconfigurations and exposure risks; relationship mapping for local agents | Defender | No | Yes | No |
| Detect suspicious agent activity, receive alerts and allow blocking for tool invocations | Defender | No | Yes | No |
| Collect A365 unified agent observability logs; investigation and threat hunting for agents | Defender | No | Yes | Yes |
| Configure spending policies at tenant, group, user, agent and environment level, with custom usage alerts (1P) | Agent 365 Cost Management | Yes | Yes | No |
| Centralized dashboards to monitor 1P spend by user, group, feature and model family | Agent 365 Cost Management | Yes | Yes | No |
| Track 1P use cases, outcomes and success rate, starting with Cowork use case categories and assisted hours | Agent 365 Cost Management | Yes | Yes | No |
| Measure spend and impact for agents built on Microsoft (1P) platforms | Agent 365 Cost Management | Yes | Yes | No |
| Set which model families each group can use, including what Auto picks in Cowork | Agent 365 Cost Management | Yes | Yes | No |
| Charge departmental usage to Azure subscriptions/resource groups; export usage via data connectors for chargeback | Agent 365 Cost Management | Yes | Yes | No |
| Delegate spending policy management to other users | Agent 365 Cost Management | Yes | Yes | No |
| Route credit requests to custom URLs (e.g., ServiceNow); manage policies and balances via Microsoft Graph APIs | Agent 365 Cost Management | Yes | Yes | No |
| Project spend and plan cost-saving measures in action center | Agent 365 Cost Management | Yes | Yes | No |
| Configure alerts for non-Microsoft (3P) agents and services | Agent 365 Cost Management | No | Yes | No |
| Detailed dashboards to monitor 3P AI spend and discover optimization opportunities | Agent 365 Cost Management | No | Yes | No |
| Track 3P AI use cases, outcomes and success rate | Agent 365 Cost Management | No | Yes | No |
| Measure spend and impact for agents built on non-Microsoft (3P) services | Agent 365 Cost Management | No | Yes | No |
| Filter reporting data with organizational attributes (manager hierarchy, organization, job function) | Agent 365 Business Analytics (Frontier public preview) | Yes | Yes | No |
| Gather employee feedback on AI usage via Pulse | Agent 365 Business Analytics (Frontier public preview) | Yes | Yes | No |
| Team-level AI spend dashboard for leaders to monitor 1P spend, forecasts and savings | Agent 365 Business Analytics (Frontier public preview) | Yes | Yes | No |
| Analyze Cowork task categories and assisted hours/value | Agent 365 Business Analytics (Frontier public preview) | Yes | Yes | No |
| Export Microsoft service data via CSV or data connectors to Fabric, Power BI, data warehouses and MCP | Agent 365 Business Analytics (Frontier public preview) | Yes | Yes | No |
| Build custom or use pre-built reports for Microsoft services | Agent 365 Business Analytics (Frontier public preview) | Yes | Yes | No |
| Detailed dashboards to monitor 3P AI spend, forecasts and optimization opportunities | Agent 365 Business Analytics (Frontier public preview) | No | Yes | No |
| Track 3P AI use cases, outcomes and success rate | Agent 365 Business Analytics (Frontier public preview) | No | Yes | No |
| Export non-Microsoft data via CSV or data connectors to Fabric, Power BI, data warehouses and MCP | Agent 365 Business Analytics (Frontier public preview) | No | Yes | No |
| Build custom or use pre-built reports for non-Microsoft services | Agent 365 Business Analytics (Frontier public preview) | No | Yes | No |
| View Microsoft service costs, task and credit history, trends and usage details | End user experience | Yes | Yes | No |
| See live credit usage while building and testing agents (Copilot Studio) | End user experience | Yes | Yes | No |
| Track credits used, credits remaining and task history (Copilot Code) | End user experience | Yes | Yes | No |

**¹** Requires Microsoft 365 E5 or E7

## Learn more

For more information about Microsoft Agent 365, check out the following resources:

- [Microsoft Agent 365 overview](https://www.microsoft.com/microsoft-agent-365)
- [Microsoft Agent 365 documentation](/en-us/microsoft-agent-365/)

## Messaging

To stay informed of upcoming changes, including new and changed features, planned maintenance, or other important announcements, visit the [Message center](/en-us/microsoft-365/admin/manage/message-center?view=o365-worldwide&amp;preserve-view=true).

## Licensing terms

For licensing terms and conditions for products and services purchased through Microsoft Commercial Volume Licensing Programs, see the [Product Terms site](https://www.microsoft.com/licensing/terms/).

## Accessibility

Microsoft remains committed to the security of your data and the accessibility of our services. For more information, see the [Microsoft Trust Center](https://www.microsoft.com/trust-center) and the [Office Accessibility Center](https://support.microsoft.com/accessibility/office-accessibility/make-your-content-accessible-to-everyone).
