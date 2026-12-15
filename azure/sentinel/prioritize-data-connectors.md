---
source: https://learn.microsoft.com/azure/sentinel/prioritize-data-connectors
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "y5m+0FGE94bpZKro2gv/BUhq2AQ="
last_modified: Sat, 05 Dec 2026 09:20:29 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/prioritize-data-connectors
sha256: 75fac22cfaa06533981826268dcaec7b8dd74aae8aabcb82a944534e40aad6a4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prioritize data connectors for Microsoft Sentinel

In this article, you learn how to plan and prioritize which data sources to use for your Microsoft Sentinel deployment. This article is part of the [Deployment guide for Microsoft Sentinel](deploy-overview).

## Determine which connectors you need

Check which data connectors are relevant to your environment, in the following order:

1. Review this list of [free data connectors](billing#free-data-sources). The free data connectors will start showing value from Microsoft Sentinel as soon as possible, while you continue to plan other data connectors and budgets.
2. Review the [custom](create-custom-connector) data connectors.
3. Review the [partner](data-connectors-reference) data connectors.

For the custom and partner connectors, we recommend that you start by setting up [CEF/Syslog](connect-cef-syslog-options) connectors, with the highest priority first, as well as any Linux-based devices.

If your data ingestion becomes too expensive, too quickly, stop or filter the logs forwarded using the [Azure Monitor Agent](/en-us/azure/azure-monitor/agents/azure-monitor-agent-overview).

Tip

Custom data connectors enable you to ingest data into Microsoft Sentinel from data sources not currently supported by built-in functionality, such as via agent, Logstash, or API. For more information, see [Resources for creating Microsoft Sentinel custom connectors](create-custom-connector).

## Alternative data ingestion requirements

If the standard configuration for data collection doesn't work well for your organization, review these and possible [alternative solutions and considerations](best-practices-data#alternative-data-ingestion-requirements).

## Filter your logs

If you choose to filter your collected logs or log content before the data is ingested into Microsoft Sentinel, [review these best practices](best-practices-data#filter-your-logs-before-ingestion).
