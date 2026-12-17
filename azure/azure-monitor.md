---
source: https://learn.microsoft.com/azure/azure-monitor
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "H7S8h8FdWCr2aT5GGviDjcUy4zA="
last_modified: Tue, 15 Dec 2026 00:11:24 GMT
learn_updated_at: 2026-09-22T06:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/
sha256: d3f8f61acaf3bc87b7d9858b355b5ae9466065a6764c71c1454b3afbe6c5ea16
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Monitor documentation

Learn about monitoring Azure and on-premises services. Understand how to aggregate and analyze metrics, logs, and traces. Respond to issues by firing alerts that can send notifications or by calling automated solutions.

## Azure Monitor

### Overview

- [What is Azure Monitor?](fundamentals/overview)
- [What can you monitor?](fundamentals/data-sources)
- [How do you collect data?](data-collection/data-collection-rule-overview)

### Get started

- [Plan your implementation](/en-us/azure/cloud-adoption-framework/manage/monitor)
- [Configure data collection](fundamentals/data-sources)
- [Understand analysis and visualization tools](fundamentals/best-practices-analysis)
- [Configure alerts and automated actions](alerts/best-practices-alerts)
- [Optimize costs](fundamentals/best-practices-cost)

## Common scenarios

### Overview

- [Monitor applications](app/app-insights-overview)
- [Monitor virtual machines](vm/monitor-virtual-machine)
- [Monitor containers](containers/kubernetes-monitoring-overview)
- [Monitor Kubernetes clusters](containers/kubernetes-monitoring-enable)
- [Multi-cloud monitoring](fundamentals/best-practices-multicloud)

## Application Insights

### Get started

- [Create a resource](app/create-workspace-resource)
- [Auto-instrumentation](app/codeless-overview)
- [Enable OpenTelemetry](app/opentelemetry-enable)
- [Overview dashboard](app/overview-dashboard)

### How-To Guide

- [Monitor your website's availability](app/availability)
- [Spot performance bottlenecks or failure hotspots](app/app-map)
- [Investigate failures, performance, and transactions](app/failures-performance-transactions)

## Azure Monitor Logs

### Get started

- [Set up a Log Analytics workspace](logs/log-analytics-workspace-overview)
- [Design a Log Analytics workspace architecture](logs/workspace-design)
- [Log Analytics Workspace Insights](logs/log-analytics-workspace-insights-overview)

### How-To Guide

- [Analyze data in Log Analytics](logs/log-analytics-tutorial)
- [Manage tables in a Log Analytics workspace](logs/manage-logs-tables)

## Metrics in Azure Monitor

### Get started

- [Azure Monitor Metrics](metrics/data-platform-metrics)
- [Azure Monitor managed service for Prometheus](metrics/prometheus-metrics-overview)
- [OpenTelemetry Guest OS metrics](vm/metrics-opentelemetry-guest)
- [Custom metrics in Azure Monitor](metrics/metrics-custom-overview)

### How-To Guide

- [Analyze metrics with Azure Monitor metrics explorer](metrics/analyze-metrics)
- [Connect Grafana to Azure Monitor Prometheus metrics](metrics/prometheus-grafana)
- [Manage an Azure Monitor workspace](metrics/azure-monitor-workspace-manage)

## Health models

### Overview

- [What are health models?](health-models/overview)
- [Health model concepts](health-models/concepts)

### How-To Guide

- [Create a health model](health-models/create)
- [Configure signals](health-models/signals)
- [Analyze health state](health-models/analyze-health)

## Monitoring agents & data collection

### Get started

- [Azure Monitor Agent](agents/azure-monitor-agent-overview)
- [Data collection rules (DCRs)](agents/data-collection-rule-overview)
- [Diagnostic settings](data-collection/diagnostic-settings)

### How-To Guide

- [Install and manage the Azure Monitor Agent](agents/azure-monitor-agent-manage)
- [Migrate to Azure Monitor Agent](vm/vminsights-migrate-agent)

## Respond to issues

### How-To Guide

- [Alerts](alerts/alerts-overview)
- [Autoscale](autoscale/autoscale-overview)

## Visualize monitoring data

### How-To Guide

- [Insights and curated visualizations](insights/insights-overview)
- [Workbooks](visualize/workbooks-overview)
- [Dashboards](visualize/tutorial-logs-dashboards)
- [Power BI](logs/log-powerbi)
- [Grafana](visualize/visualize-grafana-overview)

## Reference

### Reference

- [CLI Reference](/en-us/cli/azure/azure-cli-reference-for-monitor)
- [PowerShell Reference](/en-us/powershell/module/az.monitor/?view=azps-9.5.0)
- [REST API Reference Index](fundamentals/azure-monitor-rest-api-index)
