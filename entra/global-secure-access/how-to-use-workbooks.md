---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-use-workbooks
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LwEfBdBUhHNMYmwuNeB4soAlbmk="
last_modified: Sat, 05 Dec 2026 09:50:48 GMT
learn_updated_at: 2026-12-05T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-use-workbooks
sha256: 6c28eaf4fec98adea402138f4f7bd7e7972e408efec17a0231f6433e3d124c5e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to use workbooks with Global Secure Access - Global Secure Access

## Overview

Workbooks combine text, log queries, metrics, and parameters into rich interactive reports. Any team member with access to the required Azure resources can create and edit workbooks. For more information about Azure Workbooks, see [Overview of Azure Workbooks](/en-us/azure/azure-monitor/visualize/workbooks-overview).

## Prerequisites

- Administrators who interact with **Global Secure Access** features must have one or more of the following role assignments depending on the tasks they're performing.
    - The [Global Secure Access Administrator role](/en-us/azure/active-directory/roles/permissions-reference) role to manage the Global Secure Access features.
    - The [Security Administrator](/en-us/azure/active-directory/roles/permissions-reference#security-administrator) to create, edit, and use workbooks.
- An existing Log Analytics workspace. For more information about Log Analytics, see [Overview of Log Analytics in Azure Monitor](/en-us/azure/azure-monitor/logs/log-analytics-overview).
- The product requires licensing. For details, see the licensing section of [What is Global Secure Access](overview-what-is-global-secure-access). If needed, you can [purchase licenses or get trial licenses](https://aka.ms/azureadlicense).

## Export Global Secure Access information to Log Analytics

Global Secure Access workbooks integrate with Log Analytics. This integration allows you to monitor and analyze logs effectively. For more information about Global Secure Access log integration with Log Analytics, see [Integrate Microsoft Entra logs with Azure Monitor logs](../identity/monitoring-health/howto-integrate-activity-logs-with-azure-monitor-logs).

For information on how to send log information to Log Analytics, see [Send logs to Azure Monitor](../identity/monitoring-health/howto-integrate-activity-logs-with-azure-monitor-logs#send-logs-to-azure-monitor).

The Global Secure Access categories are:

| Log type | Diagnostic settings category |
| --- | --- |
| Traffic logs | `NetworkAccessTrafficLogs` |
| Audit logs (Preview) | `AuditLogs` |
| Enriched Microsoft 365 logs (Preview) | `EnrichedOffice365AuditLogs` |
| Remote Network Health Logs (Preview) | `RemoteNetworkHealthLogs` |
| Generative AI Insights logs (Preview) | `NetworkAccessGenerativeAIInsights` |

[![Screenshot of the Microsoft Entra diagnostic settings, with the Global Secure Access logs categories selected.](media/how-to-use-workbooks/add-diagnostic-setting.png)](media/how-to-use-workbooks/add-diagnostic-setting.png#lightbox)

## View Global Secure Access workbooks

In the Microsoft Entra admin center, navigate to **Global Secure Access** &gt; **Monitor** &gt; **Workbooks** to view predefined workbooks. Note that you won't see the workbooks unless logging data has been captured.

**Network Traffic Insights workbook** - Provides an overview of all traffic logs within your network, offering insights into data transfer, anomalies, and potential threats.

**Remote Network Health workbook** - Monitors the health and performance of remote networks, ensuring that all remote connections are reliable and secure.

**Clients Activity and Status workbook** - Offers an overview of the clients connected to your network, including their health status and activity levels.

**Discovered Application Segments workbook** - Identifies and categorizes application segments discovered within your network, aiding in effective monitoring and management of applications.

**Enriched Microsoft 365 Logs workbook** - Provides a detailed view of Microsoft 365 log data, enriched with contextual information to enhance visibility into user activities and potential security threats.
