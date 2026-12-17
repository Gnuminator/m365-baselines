---
source: https://learn.microsoft.com/azure/azure-monitor/metrics/data-platform-metrics
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "jAs9sZYvUaasCZ16J3+Vni702OI="
last_modified: Mon, 14 Dec 2026 18:10:26 GMT
learn_updated_at: 2026-09-22T06:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/metrics/data-platform-metrics
sha256: 8cbc1d5d974af6bcc11bccd98d2f284bd1b5913a61b020efb91f42dc7915e4e3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Metrics in Azure Monitor - Azure Monitor

Azure Monitor Metrics is a feature of Azure Monitor that collects numeric data from monitored resources into a time-series database. Metrics are numerical values that are collected at regular intervals and describe some aspect of a system at a particular time.

Note

Azure Monitor Metrics is one half of the data platform that supports Azure Monitor. The other half is [Azure Monitor Logs](../logs/data-platform-logs), which collects and organizes log and performance data. You can analyze that data by using a rich query language.

## Metric implementations

Azure Monitor supports multiple metric implementations that are optimized for different sources, collection methods, and analysis tools:

- **Platform metrics** are collected automatically from Azure resources. They require no configuration and have no ingestion or storage cost.
- **[Advanced platform metrics](metrics-advanced-platform)** extend platform metrics with deeper, more granular data for supported resource providers. You explicitly opt in to these paid metrics at the resource level. Advanced platform metrics are currently in public preview.
- **Metrics in an [Azure Monitor workspace](azure-monitor-workspace-overview)** include Prometheus and OpenTelemetry metrics from Kubernetes clusters, virtual machines, Arc-enabled servers, applications, and other sources. OpenTelemetry ingestion is in preview. Use PromQL to analyze these metrics and Grafana to visualize them.

Note

Native custom metrics remain available in public preview for existing implementations, but they won't become generally available. For new solutions, use the OpenTelemetry-based path described in [Custom metrics in Azure Monitor](metrics-custom-overview).

[![Diagram that shows sources and uses of metrics.](media/data-platform-metrics/metrics-overview.png)](media/data-platform-metrics/metrics-overview.png#lightbox)

The differences between each of the metrics are summarized in the following table.

| Category | Platform metrics | Advanced platform metrics | Metrics in Azure Monitor workspace |
| --- | --- | --- | --- |
| Sources | Azure resources | Supported Azure resources | Kubernetes clusters, virtual machines, Arc-enabled servers, instrumented applications, and other OpenTelemetry sources |
| Configuration | None | Opt in at the resource level | Configure an Azure Monitor workspace and a Prometheus or OpenTelemetry collection pipeline |
| Storage | Azure subscription | Azure subscription | [Azure Monitor workspace](azure-monitor-workspace-overview) |
| Cost | No ingestion or storage charge | Paid | Paid |
| Aggregation | Preaggregated | Preaggregated | Raw time-series data |
| Analyze | [Metrics explorer](analyze-metrics) | [Metrics explorer](analyze-metrics) | [PromQL](prometheus-api-promql) |
| Alert | [Metric alert rules](../alerts/tutorial-metric-alert) | [Metric alert rules](../alerts/tutorial-metric-alert) | [Query-based metric alert rules (preview)](../alerts/alerts-query-based-metric-alerts-overview) and [Prometheus alert rules](prometheus-rule-groups) |
| Visualize | [Metrics explorer](analyze-metrics), [Workbooks](../visualize/workbooks-overview), [Azure dashboards](../app/overview-dashboard#create-custom-kpi-dashboards-using-application-insights), and [Grafana](../visualize/visualize-grafana-overview) | [Metrics explorer](analyze-metrics), [Workbooks](../visualize/workbooks-overview), [Azure dashboards](../app/overview-dashboard#create-custom-kpi-dashboards-using-application-insights), and [Grafana](../visualize/visualize-grafana-overview) | [Dashboards with Grafana](../visualize/visualize-grafana-overview), [Azure Managed Grafana](/en-us/azure/managed-grafana/overview), and [Workbooks](../visualize/workbooks-overview) |
| Retrieve | Azure Monitor Metrics data plane APIs, client libraries, and command-line tools | Azure Monitor Metrics data plane APIs, client libraries, and command-line tools | [Prometheus HTTP API](prometheus-api-promql) |

Use the following client libraries and command-line tools to retrieve platform and advanced platform metrics:

- [Azure CLI](/en-us/cli/azure/monitor/metrics)
- [Azure PowerShell cmdlets](/en-us/powershell/module/az.monitor)
- [REST API](rest-api-walkthrough) or client library
- [.NET](/en-us/dotnet/api/overview/azure/Monitor.Query-readme)
- [Go](https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/monitor/query/azmetrics)
- [Java](/en-us/java/api/overview/azure/monitor-query-readme)
- [JavaScript](/en-us/javascript/api/overview/azure/monitor-query-readme)
- [Python](/en-us/python/api/overview/azure/monitor-query-readme)

## Data collection

Azure Monitor collects metrics from the following sources. After these metrics are collected in the Azure Monitor metric database, they can be evaluated together regardless of their source:

- **Azure resources**: Azure resources create platform metrics that give you visibility into their health and performance. Each type of resource creates a [distinct set of metrics](../reference/metrics-index) without any configuration required. Azure Monitor collects platform metrics from Azure resources at a one-minute frequency unless the metric's definition specifies otherwise.
- **Applications**: Application Insights creates metrics for your monitored applications to help you detect performance issues and track trends in how your application is being used. In preview, applications can also send OpenTelemetry metrics to an Azure Monitor workspace by using [OpenTelemetry Protocol ingestion](../containers/opentelemetry-protocol-ingestion).
- **Virtual machines and Arc-enabled servers**: In preview, [Azure Monitor Agent](../containers/opentelemetry-ingest-agent) can receive OpenTelemetry Protocol metrics from applications and forward them to an Azure Monitor workspace. Azure Monitor Agent also collects [OpenTelemetry system metrics](../vm/metrics-opentelemetry-guest) from the guest operating system.
- **Kubernetes clusters**: [Azure Monitor managed service for Prometheus](prometheus-metrics-overview) scrapes Prometheus metrics from Kubernetes clusters and stores them in an Azure Monitor workspace. For the metrics scraped by default, see [Default Prometheus metrics configuration](../containers/prometheus-metrics-scrape-default).
- **Other OpenTelemetry sources**: In preview, an open-source OpenTelemetry Collector can send metrics directly to Azure Monitor ingestion endpoints. For configuration options, see [Ingest OpenTelemetry Protocol signals into Azure Monitor](../containers/opentelemetry-protocol-ingestion).

Note

Metrics from different sources and collection methods might use different aggregations. For example, platform metrics are pre-aggregated and stored in a time-series database, while Prometheus metrics are stored as raw data. Resource metrics might also have a different latency than other metrics. Differences in aggregation and latency can lead to different metric values for a specific sample time. Over time when latency ceases to be an issue, and when analyzing the metrics at the same time granularity, these differences disappear. For specific latency expectations for platform metrics exported via diagnostic settings, see [Log data ingestion time in Azure Monitor](../logs/data-ingestion-time#azure-metrics-resource-logs-activity-logs).

## Data plane APIs

Azure Monitor provides REST APIs that allow you to get data in and out of Azure Monitor Metrics.

- **Custom metrics API** - [Custom metrics](metrics-custom-overview) allow you to load your own metrics into the Azure Monitor Metrics database. The same analysis tools that process Azure Monitor platform metrics can then use those metrics.
- **Azure Monitor Metrics REST API** - Allows you to access Azure Monitor platform metrics definitions and values. For more information, see [Azure Monitor REST API](/en-us/rest/api/monitor/metrics/list). For information on how to use the API, see the [Azure monitoring REST API walkthrough](rest-api-walkthrough).
- **Azure Monitor Metrics Batch REST API** - [Azure Monitor Metrics Batch API](/en-us/rest/api/monitor/metrics-batch/) is a high-volume API designed for customers with large volume metrics queries. It's similar to the existing standard Azure Monitor Metrics REST API, but provides the capability to retrieve metric data for up to 50 resource IDs in the same subscription and region in a single batch API call. This improves query throughput and reduces the risk of throttling.

## Security

All communication between connected systems and the Azure Monitor service is encrypted using the TLS 1.2 (HTTPS) protocol. The Microsoft SDL process is followed to ensure all Azure services are up-to-date with the most recent advances in cryptographic protocols.

Secure connection is established between the agent and the Azure Monitor service using certificate-based authentication and TLS with port 443. Azure Monitor uses a secret store to generate and maintain keys. Private keys are rotated every 90 days and are stored in Azure and are managed by the Azure operations who follow strict regulatory and compliance practices. For more information on security, see [Encryption of data in transit](/en-us/azure/security/fundamentals/encryption-overview#encryption-of-data-in-transit), [Encryption of data at rest](/en-us/azure/security/fundamentals/encryption-atrest), and [Azure Monitor security overview and guidelines](../fundamentals/best-practices-security).

## Metrics explorer

Use [Metrics explorer](analyze-metrics) to interactively analyze the data in your metric database and chart the values of multiple metrics over time. Pin the charts to a dashboard to view them with other visualizations. Retrieve metrics by using the [Azure monitoring REST API](rest-api-walkthrough).

[![Screenshot that shows an example graph in Metrics explorer that displays server requests, server response time, and failed requests.](media/data-platform-metrics/metrics-explorer.png)](media/data-platform-metrics/metrics-explorer.png#lightbox)

For more information, see [Analyze metrics with Azure Monitor metrics explorer](analyze-metrics).

## Data structure

Data that Azure Monitor Metrics collects, is stored in a time-series database that's optimized for analyzing time-stamped data. Each set of metric values is a time series with the following properties:

- The time when the value was collected.
- The resource that the value is associated with.
- A namespace that acts like a category for the metric.
- A metric name.
- The value itself.
- Multiple dimensions when they're present. Dimension limits depend on the metric implementation.

## Multi-dimensional metrics

One of the challenges to metric data is that it often has limited information to provide context for collected values. Azure Monitor addresses this challenge with multi-dimensional metrics.

Metric dimensions are name/value pairs that carry more data to describe the metric value. For example, a metric called *Available disk space* might have a dimension called *Drive* with values *C:* and *D:*. That dimension would allow viewing available disk space across all drives or for each drive individually.

See [Apply dimension filters and splitting](analyze-metrics?#use-dimension-filters-and-splitting) for details on viewing metric dimensions in metrics explorer.

### Nondimensional metric

The following table shows sample data from a nondimensional metric, network throughput. It can only answer a basic question like "What was my network throughput at a given time?"

| Timestamp | Metric value |
| --- | --- |
| 8/9/2017 8:14 | 1,331.8 Kbps |
| 8/9/2017 8:15 | 1,141.4 Kbps |
| 8/9/2017 8:16 | 1,110.2 Kbps |

### Network throughput and two dimensions ("IP" and "Direction")

The following table shows sample data from a multidimensional metric, network throughput with two dimensions called *IP* and *Direction*. It can answer questions such as "What was the network throughput for each IP address?" and "How much data was sent versus received?"

| Timestamp | Dimension "IP" | Dimension "Direction" | Metric value |
| --- | --- | --- | --- |
| 8/9/2017 8:14 | IP="192.168.5.2" | Direction="Send" | 646.5 Kbps |
| 8/9/2017 8:14 | IP="192.168.5.2" | Direction="Receive" | 420.1 Kbps |
| 8/9/2017 8:14 | IP="10.24.2.15" | Direction="Send" | 150.0 Kbps |
| 8/9/2017 8:14 | IP="10.24.2.15" | Direction="Receive" | 115.2 Kbps |
| 8/9/2017 8:15 | IP="192.168.5.2" | Direction="Send" | 515.2 Kbps |
| 8/9/2017 8:15 | IP="192.168.5.2" | Direction="Receive" | 371.1 Kbps |
| 8/9/2017 8:15 | IP="10.24.2.15" | Direction="Send" | 155.0 Kbps |
| 8/9/2017 8:15 | IP="10.24.2.15" | Direction="Receive" | 100.1 Kbps |

Note

Dimension names and dimension values are case-insensitive.

## Retention of metrics

### Platform and custom metrics

Platform and custom metrics are stored for **93 days** with the following exceptions:

- **Classic guest OS metrics**: These performance counters are collected by the [Windows diagnostic extension](../agents/diagnostics-extension-overview) or the [Linux diagnostic extension](/en-us/azure/virtual-machines/extensions/diagnostics-linux) and routed to an Azure Storage account. Retention for these metrics is guaranteed to be at least 14 days, although no expiration date is written to the storage account.

    For performance reasons, the portal limits how much data it displays based on volume. So, the actual number of days that the portal retrieves can be longer than 14 days if the volume of data being written isn't large.
- **Guest OS metrics sent to Azure Monitor Metrics**: These performance counters are collected by the [Windows diagnostic extension](../agents/diagnostics-extension-overview) and sent to the [Azure Monitor data sink](../agents/diagnostics-extension-overview#data-destinations), or the [InfluxData Telegraf agent](https://www.influxdata.com/time-series-platform/telegraf/) on Linux machines, or the newer [Azure Monitor Agent](../agents/azure-monitor-agent-overview) via data-collection rules. Retention for these metrics is 93 days.
- **Guest OS metrics collected by the Log Analytics agent (retired)**: The Log Analytics agent was retired in August 2024. Don't deploy it for new metric collection. Use the [Azure Monitor Agent](../agents/azure-monitor-agent-overview) instead. For legacy deployments, the Log Analytics agent collected these performance counters and sent them to a Log Analytics workspace. Retention is 31 days and can be extended up to two years.
- **Application Insights log-based metrics**: Behind the scenes, [log-based metrics](../app/metrics-overview#log-based-metrics) translate into log queries. Their retention is variable and matches the retention of events in underlying logs, which is 31 days to two years. For Application Insights resources, logs are stored for 90 days.

Note

You can [send platform metrics for Azure Monitor resources to a Log Analytics workspace](../data-collection/diagnostic-settings) for long-term trending.

While platform and custom metrics are stored for 93 days, you can only query (in the **Metrics** tile) for a maximum of 30 days' worth of data on any single chart. This limitation doesn't apply to log-based metrics. If you see a blank chart or your chart displays only part of metric data, verify that the difference between start and end dates in the time picker doesn't exceed the 30-day interval. After you've selected a 30-day interval, you can [pan](analyze-metrics#pan-across-metrics-data) the chart to view the full retention window.

Note

Moving or renaming an Azure Resource may result in a loss of metric history for that resource.

### Prometheus metrics

Prometheus metrics are stored for **18 months**, but a PromQL query can only span a maximum of 32 days.
