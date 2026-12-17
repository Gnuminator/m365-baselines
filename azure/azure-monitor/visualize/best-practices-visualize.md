---
source: https://learn.microsoft.com/azure/azure-monitor/visualize/best-practices-visualize
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "0KnodV4isl0Jt52F0iNNz01qeNA="
last_modified: Mon, 14 Dec 2026 19:03:42 GMT
learn_updated_at: 2026-04-02T22:17:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/visualize/best-practices-visualize
sha256: 36ee9fae9175673720bdb95ec3c5b97495a8f376551610ea7975b78e39fb7739
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Monitor best practices - Analysis and visualizations - Azure Monitor

This article compares the different options for visualizing collected data in Azure Monitor and description of different scenarios where each tool is most useful. It also provides guidance on how to choose the right visualization tool for your needs.

## Azure workbooks

[Azure workbooks](workbooks-overview) provide a flexible canvas for data analysis and the creation of rich visual reports. You can use workbooks to tap into the most complete set of data sources from across Azure and combine them into unified interactive experiences. They're especially useful to prepare end-to-end monitoring views across multiple Azure resources. Insights, such as Container insights and VM insights, use prebuilt workbooks to present you with critical health and performance information for a particular service. You can access a gallery of workbooks on the **Workbooks** tab in Azure Monitor, create custom workbooks, or leverage Azure GitHub community templates to meet the requirements of your different users.

[![Diagram that shows screenshots of three pages from a workbook, including Analysis of Page Views, Usage, and Time Spent on Page.](media/visualizations/workbook.png)](media/visualizations/workbook.png#lightbox)

Azure workbooks are ideal for Azure managed hybrid and edge environments, including hybrid environments with Azure Arc. They allow you to create custom reports based on data from insights and provide integrations with other Azure features for actions and automation.

## Grafana

[Grafana](https://grafana.com/) is an open platform that excels in operational dashboards. It allows you to combine data queries, query results, and perform open-ended client-side data processing.

You have two options for using Grafana with Azure, Dashboards with Grafana and Azure Managed Grafana.

**Dashboards with Grafana (Preview)** is available in the Azure portal for no additional cost. This option supports Azure Monitor and Azure Managed Prometheus. It uses the current user authentication. Grafana OSS features are included. If you are only using data sources provided by Azure, this is your best and easiest option.

To understand the workflow for Dashboards with Grafana, see [Use Azure Monitor Dashboards with Grafana (Preview)](visualize-use-grafana-dashboards).

However, if you want to:

- use open-source or other external data sources
- audit usage logs
- use private networking
- use managed identity authentication or service principal methods

**Azure Managed Grafana** is the correct choice.

For an overview of each choice, see [Visualize with Grafana](visualize-grafana-overview).

[Azure Managed Grafana](/en-us/azure/managed-grafana/overview) optimizes this experience for Azure-native data stores such as Azure Monitor and Azure Data Explorer. You can easily connect to any resource in your subscription and view all resulting telemetry in a familiar Grafana dashboard. It integrates into the Azure Monitor portal and includes out-of-the-box dashboards for Azure resources and also supports pinning charts from Azure Monitor metrics and logs to Grafana dashboards. See [Visualize with Grafana](visualize-grafana-overview) to get started.

Grafana has plug-ins and dashboard templates for application performance monitoring (APM) tools such as Dynatrace, New Relic, and AppDynamics. It also has AWS CloudWatch and GCP BigQuery plug-ins for multicloud monitoring.

All versions of Grafana include the [Azure Monitor datasource plug-in](visualize-grafana-overview) to visualize your Azure Monitor metrics and logs. The [out-of-the-box Grafana Azure alerts dashboard](https://grafana.com/grafana/dashboards/15128-azure-alert-consumption/) allows you to view and consume Azure monitor alerts for Azure Monitor, your Azure datasources, and Azure Monitor managed service for Prometheus.

[![Screenshot that shows Grafana visualizations.](media/visualizations/grafana.png)](media/visualizations/grafana.png#lightbox)

Grafana is ideal for data visualizations and dashboards in cloud-native scenario such as Kubernetes as well as multicloud, open source software, and third-party integrations. It provides interoperability with open-source and third-party tools and allows you to share dashboards outside of the Azure portal.

## Azure dashboards

[Azure dashboards](/en-us/azure/azure-portal/azure-portal-dashboards) are useful in providing a single pane of glass for your Azure infrastructure and services. While a workbook provides richer functionality, a dashboard can combine Azure Monitor data with data from other Azure services. Learn how to create a dashboard from the following video:

## Power BI

[Power BI](https://powerbi.microsoft.com/documentation/powerbi-service-get-started/) is useful for creating business-centric dashboards and reports, along with reports that analyze long-term KPI (Key Performance Indicator) trends. You can [import the results of a log query](../logs/log-powerbi) into a Power BI dataset, which allows you to take advantage of features such as combining data from different sources and sharing reports on the web and mobile devices.

[![Screenshot that shows an example Power BI report for IT operations.](media/visualizations/power-bi.png)](media/visualizations/power-bi.png#lightbox)

## Other options

Some Azure Monitor partners provide visualization functionality. An Azure Monitor partner might provide out-of-the-box visualizations to save you time, although these solutions might have an extra cost.

You can also build your own custom websites and applications using metric and log data in Azure Monitor using the REST API. The REST API gives you flexibility in UI, visualization, interactivity, and features.
