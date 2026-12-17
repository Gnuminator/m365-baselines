---
source: https://learn.microsoft.com/azure/azure-monitor/app/app-insights-overview
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "LakcYkPIs5Th+oDik4u/gaatm5k="
last_modified: Mon, 14 Dec 2026 18:21:10 GMT
learn_updated_at: 2026-10-09T22:14:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview
sha256: 108a294f7ba069b9a2956f0a1dbcb40204e25a39e65f95a57042f1687e7f4a87
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Application Insights OpenTelemetry observability overview - Azure Monitor

Azure Monitor Application Insights is an application performance monitoring (APM) feature of [Azure Monitor](../overview). For supported scenarios, you can use OpenTelemetry (OTel), a vendor-neutral observability framework, to instrument your applications and collect telemetry data, then analyze that telemetry in Application Insights.

[![A screenshot of the Azure Monitor Application Insights user interface displaying an application map.](media/app-insights-overview/app-insights-overview.png)](media/app-insights-overview/app-insights-overview.png#lightbox)

## Application Insights Experiences

Application Insights supports OpenTelemetry (OTel) to collect telemetry data in a standardized format across platforms. Integration with Azure services allows for efficient monitoring and diagnostics, improving application observability and performance.

### Investigate

Use these tools to diagnose issues and understand your application's runtime behavior.

- [Application dashboard](overview-dashboard): An at-a-glance assessment of your application's health and performance.
- [Application map](app-map): A visual overview of application architecture and components' interactions.
- [Live metrics](live-stream): A real-time analytics dashboard for insight into application activity and performance.
- [Search view](failures-performance-transactions?tabs=search-view): Trace and diagnose transactions to identify issues and optimize performance.
- [Availability view](availability-overview): Proactively monitor and test the availability and responsiveness of application endpoints.
- [Failures view](failures-performance-transactions?tabs=failures-view): Identify and analyze failures in your application to minimize downtime.
- [Performance view](failures-performance-transactions?tabs=performance-view): Review application performance metrics and potential bottlenecks.
- [Agents details](agents-view): A unified view for monitoring AI agents across Microsoft Foundry, Copilot Studio, and third-party agents.

### Monitoring

Use these tools to continuously track your application's health and set up proactive notifications.

- [Alerts](../alerts/alerts-overview): Monitor a wide range of aspects of your application and trigger various actions.
- [Metrics](../essentials/metrics-getting-started): Dive deep into metrics data to understand usage patterns and trends.
- [Diagnostic settings](../essentials/diagnostic-settings): Configure streaming export of platform logs and metrics to the destination of your choice.
- [Logs](../logs/log-analytics-overview): Retrieve, consolidate, and analyze all data collected into Azure Monitoring Logs.
- [Workbooks](../visualize/workbooks-overview): Create interactive reports and dashboards that visualize application monitoring data.
- [Dashboards with Grafana](grafana-dashboards): Create, customize, and share Grafana dashboards for Application Insights data directly in the Azure portal.
- [SDK Stats](sdk-stats): Visualize exporter success, dropped counts, retry counts, and drop reasons from Application Insights SDKs and agents.

### Usage

Use these tools to understand how users interact with your application.

- [Users, sessions, and events](usage#users-sessions-and-events): Determine when, where, and how users interact with your web app.
- [Funnels](usage#funnels): Analyze conversion rates to identify where users progress or drop off in the funnel.
- [Flows](usage#user-flows): Visualize user paths on your site to identify high engagement areas and exit points.
- [Cohorts](usage#cohorts): Group users by shared characteristics to simplify trend identification, segmentation, and performance troubleshooting.

### Code analysis

Use these tools to profile and debug your application code.

- [.NET Profiler](../profiler/profiler-overview): Capture, identify, and view performance traces for your application.
- [Code optimizations](../insights/code-optimizations): Harness AI to create better and more efficient applications.
- [Snapshot debugger](../snapshot-debugger/snapshot-debugger): Automatically collect debug snapshots when exceptions occur in .NET application

## Logic model

The logic model diagram visualizes components of Application Insights and how they interact.

[![Diagram that shows the path of data as it flows through the layers of the Application Insights service.](media/app-insights-overview/app-insights-overview-blowout.svg)](media/app-insights-overview/app-insights-overview-blowout.svg#lightbox)

Note

Firewall settings must be adjusted for data to reach ingestion endpoints. For more information, see [Azure Monitor endpoint access and firewall configuration](../fundamentals/azure-monitor-network-access).

## Getting started

This section covers getting started with OpenTelemetry-based data collection in Azure Monitor Application Insights.

Entry points include:

- Server-side web apps
- Server-side web apps hosted on a Virtual Machine (VM)
- Client-side JavaScript apps
- Azure Functions
- AI Agents

Tip

- For most code-based server-side scenarios, use the Microsoft OpenTelemetry Distro for .NET, Node.js, and Python, or the Azure Monitor OpenTelemetry Distro for Java.
- Scenarios where OpenTelemetry isn't available are clearly identified.

Choose the tab that best matches your workload or hosting model. Each tab shows the recommended data-collection path for that scenario.

### Set up data collection

# [Web apps](#tab/webapps)
Use this path for server-side web apps that you instrument in code.

1. Create an [Application Insights resource](create-workspace-resource).
2. Get the resource's [connection string](connection-strings).
3. For .NET, Node.js, and Python, add the [Microsoft OpenTelemetry Distro](opentelemetry-enable) to your app. For Java, use the Azure Monitor OpenTelemetry Distro.
4. Configure the [connection string](opentelemetry-configuration#connection-string).

Tip

Some platforms enable data collection automatically through [automatic instrumentation](codeless-overview#autoinstrumentation-for-azure-monitor-application-insights). Switch to code-based instrumentation with the [Microsoft OpenTelemetry Distro](opentelemetry-enable) for .NET, Node.js, and Python, or the Azure Monitor OpenTelemetry Distro for Java, if you want more configuration and extensibility options.

# [VM](#tab/vm)
Use this path when your app runs on a virtual machine or virtual machine scale set. The code-based flow is the same as for other server-side apps.

1. Create an [Application Insights resource](create-workspace-resource).
2. Get the resource's [connection string](connection-strings).
3. For .NET, Node.js, and Python, add the [Microsoft OpenTelemetry Distro](opentelemetry-enable) to your app. For Java, use the Azure Monitor OpenTelemetry Distro.
4. Configure the [connection string](opentelemetry-configuration#connection-string).

Tip

Some platforms enable data collection automatically through [automatic instrumentation](codeless-overview#autoinstrumentation-for-azure-monitor-application-insights). Switch to code-based instrumentation with the [Microsoft OpenTelemetry Distro](opentelemetry-enable) for .NET, Node.js, and Python, or the Azure Monitor OpenTelemetry Distro for Java, if you want more configuration and extensibility options.

# [JavaScript](#tab/js)
Use this path for browser telemetry such as page views and user interactions. Browser apps use the [Application Insights JavaScript SDK](javascript-sdk), not OpenTelemetry.

1. Create an [Application Insights resource](create-workspace-resource).
2. Get the resource's [connection string](connection-strings).
3. Add the [JavaScript SDK](javascript-sdk) to your app.
4. Configure the [connection string](javascript-sdk#paste-the-connection-string-in-your-environment).

Note

The Application Insights JavaScript SDK doesn't use OpenTelemetry. For more information, see [Can OpenTelemetry be used for web browsers?](application-insights-faq#can-opentelemetry-be-used-for-web-browsers)

# [Functions](#tab/functions)
Use this path for Azure Functions. Start with the function app settings, and then follow the Functions article for the language-specific steps.

1. Enable OpenTelemetry in your function app's [`host.json`](/en-us/azure/azure-functions/functions-host-json) file by setting `"telemetryMode": "OpenTelemetry"`.
2. Add the `APPLICATIONINSIGHTS_CONNECTION_STRING` [application setting](/en-us/azure/azure-functions/functions-app-settings) by using your Application Insights [connection string](connection-strings).
3. Complete the language-specific instrumentation and any required worker settings in [Use OpenTelemetry with Azure Functions](/en-us/azure/azure-functions/opentelemetry-howto).

Note

OpenTelemetry isn't currently supported for [C# in-process apps](/en-us/azure/azure-functions/functions-dotnet-class-library).

# [Kubernetes](#tab/aks)
Use this path for apps running on Azure Kubernetes Service (AKS). The code-based flow is the same as for other server-side apps.

1. Create an [Application Insights resource](create-workspace-resource).
2. Get the resource's [connection string](connection-strings).
3. For .NET, Node.js, and Python, add the [Microsoft OpenTelemetry Distro](opentelemetry-enable) to your app. For Java, use the Azure Monitor OpenTelemetry Distro.
4. Configure the [connection string](opentelemetry-configuration#connection-string).

Note

[Automatic instrumentation](../containers/kubernetes-codeless) for [Azure Kubernetes Service (AKS)](/en-us/azure/aks/what-is-aks) is available as a public preview.

# [Agents](#tab/agents)
Use this path for AI agents. Choose the setup that matches your hosting model.

- **Managed hosting**

    - **Azure AI Foundry:** For Foundry-managed agents and workflows, start with [tracing setup in Foundry](/en-us/azure/foundry/observability/how-to/trace-agent-setup). For app-side instrumentation, you can also use the Microsoft OpenTelemetry Distro with the [Foundry SDK](/en-us/azure/foundry-classic/how-to/develop/trace-agents-sdk).
- **Self-hosting**

    - **Microsoft Agent Framework:** If you're building an agent from scratch and self-hosting, use the [Microsoft Agent Framework](/en-us/agent-framework/agents/observability) to orchestrate your agent and emit telemetry to Azure Monitor.
    - **Third-party agents:** If you built an agent elsewhere, use the Azure AI OpenTelemetry Tracer to emit telemetry to Azure Monitor. These agents can also be registered in Azure AI Foundry. For framework-specific guidance, see [Enable tracing for agents built on LangChain & LangGraph](/en-us/azure/foundry/observability/how-to/trace-agent-framework#configure-tracing-for-langchain-and-langgraph) and [Enable tracing for agents built on OpenAI Agents SDK](/en-us/azure/foundry/observability/how-to/trace-agent-framework#configure-tracing-for-openai-agents-sdk).

After telemetry is flowing, you're ready to explore the Application Insights [agent details view](agents-view#monitor-ai-agents-with-application-insights).

If you choose to collect full prompt information, for example by using the `EnableSensitiveData` flag in Agent Framework, you can search through prompts in the **Search** view and review conversations, including assistant messages, system prompts, and tool usage, in the [Transaction Details](agents-view#end-to-end-transaction-details-view) view.

Give each agent a distinct name so you can tell them apart in the Agent details view. If your agentic components are part of a larger application, consider sending them to an existing Application Insights resource.

If you also want to see your agents in Azure AI Foundry in addition to Azure Monitor, [connect an Application Insights resource to your Foundry project](/en-us/azure/foundry/observability/how-to/trace-agent-setup#connect-application-insights-to-your-foundry-project).

You can also set up evaluations in these ways:

- **Batch evaluations**
    - **Local evaluations with Azure AI Evaluation SDK:** [Run evaluations on your development machine during testing.](/en-us/azure/foundry-classic/how-to/develop/evaluate-sdk)
    - **Cloud evaluations with the Foundry SDK:** [Execute evaluations in Azure for larger datasets or team collaboration.](/en-us/azure/foundry/how-to/develop/cloud-evaluation)
    - **Foundry portal-based evaluations:** [Use the Foundry portal for no-code evaluation workflows.](/en-us/azure/foundry/how-to/evaluate-generative-ai-app)
- **Continuous evaluations:** [Set up automated evaluations that run against production traffic](/en-us/azure/foundry-classic/how-to/continuous-evaluation-agents) to detect quality regressions.

---

After you complete the setup for your scenario, run your app and wait a few minutes for telemetry to appear in Application Insights. Then explore Application Insights experiences.

Important

If you're migrating from older Application Insights SDKs, see [Migrate to Azure Monitor OpenTelemetry](migrate-to-opentelemetry).

## Other OpenTelemetry integrations on Azure

Azure Monitor Application Insights integrates with other Azure services that use OpenTelemetry. Use the following resources for Azure services, software development kits (SDKs), and tools that use OpenTelemetry:

| Integration | Description |
| --- | --- |
| [Azure SDK semantic conventions](https://github.com/Azure/azure-sdk/blob/main/docs/observability/opentelemetry-conventions.md) | OpenTelemetry attribute naming conventions used across all Azure SDKs. |
| [Java tracing in the Azure SDK](/en-us/azure/developer/java/sdk/tracing) | Distributed tracing support for Azure SDK for Java clients. |
| [Azure Cosmos DB SDK observability](/en-us/azure/cosmos-db/nosql/sdk-observability) | OpenTelemetry traces and metrics emitted by the Azure Cosmos DB SDK. |
| [.NET observability with OpenTelemetry](/en-us/dotnet/core/diagnostics/observability-with-otel) | OpenTelemetry instrumentation guidance for .NET applications. |
| [Azure Monitor pipeline at edge and multicloud](../essentials/edge-pipeline-configure) | Collect and forward OpenTelemetry data from edge and multicloud environments to Azure Monitor. |
| [OpenTelemetry ingestion into Azure Data Explorer](/en-us/azure/data-explorer/open-telemetry-connector) | Ingest OpenTelemetry data into Azure Data Explorer, Synapse Data Explorer, and Real-Time Intelligence. |
| [Azure Container Apps OpenTelemetry agent](/en-us/azure/container-apps/opentelemetry-agents) | Built-in OpenTelemetry agent for Azure Container Apps. |
| [Aspire dashboard](/en-us/dotnet/aspire/fundamentals/dashboard/overview) | Local development dashboard for viewing OpenTelemetry traces and metrics from .NET Aspire apps. |

## Troubleshooting

For assistance with troubleshooting Application Insights, see [our dedicated troubleshooting documentation](/en-us/troubleshoot/azure/azure-monitor/welcome-azure-monitor).

## Help and support

### Azure technical support

For Azure support issues, open an [Azure support ticket](https://azure.microsoft.com/support/create-ticket/).

### General Questions

Post general questions to the [Microsoft Questions and Answers forum](/en-us/answers/topics/24223/azure-monitor.html).

### Coding Questions

Post coding questions to [Stack Overflow](https://stackoverflow.com/questions/tagged/azure-application-insights) by using an `azure-application-insights` tag.

### Feedback Community

Leave product feedback for the engineering team in the [Feedback Community](https://feedback.azure.com/d365community/forum/3887dc70-2025-ec11-b6e6-000d3a4f09d0).
