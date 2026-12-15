---
source: https://learn.microsoft.com/azure/sentinel/configure-data-retention-archive
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "PKXbgZtrSWgzphahPjuNqzQyL88="
last_modified: Sat, 05 Dec 2026 09:19:55 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/configure-data-retention-archive
sha256: c120656b47f7245a1b51543dd1b9df9fd672ed996449f56ba926217b686883c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Interactive and Long-term Data Retention in Microsoft Sentinel

In the [Enable UEBA](enable-entity-behavior-analytics) step of the deployment guide, you enabled the User and Entity Behavior Analytics (UEBA) feature to streamline your analysis process. In this article, you learn how to set up interactive and long-term data retention, to make sure your organization retains the data that's important in the long term. This article is part of the [Deployment guide for Microsoft Sentinel](deploy-overview).

## Configure data retention

Retention policies define when to remove data, or mark it for long-term retention, in a Log Analytics workspace. Long-term retention lets you keep older, less used data in your workspace at a reduced cost. To set up data retention plans, consult [Log retention plans in Microsoft Sentinel](log-plans), and use one or both of these methods, depending on your use case:

- [Configure interactive and long-term data retention for one or more tables](/en-us/azure/azure-monitor/logs/data-retention-configure) (one table at a time)
- [Configure data retention for multiple tables](https://github.com/Azure/Azure-Sentinel/tree/master/Tools/Archive-Log-Tool) at once
