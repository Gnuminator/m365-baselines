---
source: https://learn.microsoft.com/azure/azure-monitor/agents/azure-monitor-agent-overview
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "02c6fsDmSTu43crm7D9THGG5xpw="
last_modified: Mon, 14 Dec 2026 18:57:35 GMT
learn_updated_at: 2026-07-28T22:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/agents/azure-monitor-agent-overview
sha256: 5c6f0bf40d66954d62d5947380baf072c7d7483a47d505b1320a381ecd98bbe1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Monitor Agent Overview - Azure Monitor

The Azure Monitor Agent collects monitoring data from the guest operating system of Azure and hybrid virtual machines (VMs). It delivers the data to Azure Monitor for use by features, insights, and other services, such as [Microsoft Sentinel](/en-us/azure/sentinel/overview) and [Microsoft Defender for Cloud](/en-us/azure/defender-for-cloud/defender-for-cloud-introduction). This article covers the Azure Monitor Agent's capabilities and supported use cases.

For a short introduction to the Azure Monitor Agent, including a demo of deploying the agent in the Azure portal, see the video [ITOps Talk: Azure Monitor Agent](https://www.youtube.com/watch?v=f8bIrFU8tCs).

Note

The Azure Monitor Agent is the supported agent for collecting guest OS data in Azure Monitor. If you're currently using the [legacy Log Analytics agent](log-analytics-agent), see [Migrate to the Azure Monitor Agent](azure-monitor-agent-migration) for guidance.

## Installation

The Azure Monitor Agent is one method of [data collection for Azure Monitor](../data-sources). You install it on VMs running in Azure, in other clouds, or on-premises, where it has access to local logs and performance data. Without the agent, you can collect data only from the host machine because you have no access to the client operating system and running processes.

You can install the agent on a single machine or at scale using various methods, including a VM extension, Azure Policy, or enabling features like VM insights. For detailed installation options and instructions, see [Install and manage the Azure Monitor Agent](azure-monitor-agent-manage).

On Linux, the agent creates local user accounts to run its services. For the full list of accounts and their purpose, see [Linux user accounts created during installation](azure-monitor-agent-manage#linux-user-accounts-created-during-installation).

## Data collection

The Azure Monitor Agent collects data according to [data collection rules (DCRs)](../essentials/data-collection-rule-overview) associated with the agent. DCRs define what data is collected, how it gets processed, and where it gets sent.

When you install the agent, it retrieves and applies any associated DCRs and periodically checks for updates. It enables centralized and consistent configuration of data collection across multiple agents and environments.

For a full conceptual and architectural description of data collection rules, associations, transformations, and destinations, see [Data collection rules (DCRs) in Azure Monitor](../essentials/data-collection-rule-overview). For guidance on organizing DCRs across environments and scenarios, see [Best practices for DCR creation and management in Azure Monitor](../essentials/data-collection-rule-best-practices).

[![Diagram that shows data collection rule associations connecting each VM to a single DCR.](media/azure-monitor-agent-overview/data-collection-rule-associations.png)](media/azure-monitor-agent-overview/data-collection-rule-associations.png#lightbox)

## Cost

There's no cost to use the Azure Monitor Agent, but you might incur charges for data ingestion and storage. For information on Log Analytics data collection and retention and for customer metrics, see [Azure Monitor logs cost calculations and options](../logs/cost-logs) and [Analyze usage in a Log Analytics workspace](../logs/analyze-usage).

## Supported regions

The Azure Monitor Agent is available for general availability features in all global Azure regions, Azure Government, and Azure operated by 21Vianet. The VM extension isn't supported in air-gapped clouds. However, the [Windows MSI client installer](azure-monitor-agent-windows-client) supports air-gapped clouds. For more information, see [Product availability by region](https://azure.microsoft.com/global-infrastructure/services/?products=monitor&amp;rar=true&amp;regions=all).

## Supported services and features

The following tables identify the different environments and features that the Azure Monitor Agent and the legacy agent currently support. This information can help you determine whether the Azure Monitor Agent supports your current requirements. For guidance about migrating specific features, see [Migrate to the Azure Monitor Agent from the Log Analytics agent](azure-monitor-agent-migration).

### Windows agents

The following tables compare Azure Monitor Agent and legacy agent capabilities on Windows.

#### Supported environments

| Environment | Azure Monitor Agent | Legacy agent |
| --- | --- | --- |
| Azure | ✓ | ✓ |
| Other clouds (Azure Arc) | ✓ | ✓ |
| On-premises (Azure Arc) | ✓ | ✓ |
| Windows Client OS | ✓ |  |

#### Data collected

| Data source | Azure Monitor Agent | Legacy agent |
| --- | --- | --- |
| Event Logs | ✓ | ✓ |
| Performance | ✓ | ✓ |
| File-based logs | ✓ | ✓ |
| Internet Information Services (IIS) logs | ✓ | ✓ |

#### Data destinations

| Destination | Azure Monitor Agent | Legacy agent |
| --- | --- | --- |
| Azure Monitor logs | ✓ | ✓ |

#### Supported services and features

| Service or feature | Azure Monitor Agent | Legacy agent |
| --- | --- | --- |
| Microsoft Sentinel | ✓ ([Scope](azure-monitor-agent-migration#identify-dependent-services)) | ✓ |
| VM insights | ✓ | ✓ |
| Microsoft Defender for Cloud (uses only the Microsoft Defender for Endpoint agent) |  |  |
| Automation Update Management (moved to Azure Update Manager) | ✓ | ✓ |
| Azure Local | ✓ |  |
| Update Manager (no longer uses agents) |  |  |
| Change tracking | ✓ | ✓ |
| SQL Best Practices Assessment | ✓ |  |

### Linux agents

The following tables compare Azure Monitor Agent and legacy agent capabilities on Linux.

#### Supported environments

| Environment | Azure Monitor Agent | Legacy agent |
| --- | --- | --- |
| Azure | ✓ | ✓ |
| Other clouds (Azure Arc) | ✓ | ✓ |
| On-premises (Azure Arc) | ✓ | ✓ |

#### Data collected

| Data source | Azure Monitor Agent | Legacy agent |
| --- | --- | --- |
| Syslog | ✓ | ✓ |
| Performance | ✓ | ✓ |
| File-based logs | ✓ |  |

#### Data destinations

| Destination | Azure Monitor Agent | Legacy agent |
| --- | --- | --- |
| Azure Monitor logs | ✓ | ✓ |

#### Supported services and features

| Service or feature | Azure Monitor Agent | Legacy agent |
| --- | --- | --- |
| Microsoft Sentinel | ✓ ([Scope](azure-monitor-agent-migration#identify-dependent-services)) | ✓ |
| VM insights | ✓ | ✓ |
| Microsoft Defender for Cloud (uses only the Microsoft Defender for Endpoint agent) |  |  |
| Automation Update Management (moved to Azure Update Manager) | ✓ | ✓ |
| Update Manager (no longer uses agents) |  |  |
| Change tracking | ✓ | ✓ |

## Supported data sources

For a list of data sources that the Azure Monitor Agent can collect and instructions on how to configure them, see [Collect data with the Azure Monitor Agent](../vm/data-collection).
