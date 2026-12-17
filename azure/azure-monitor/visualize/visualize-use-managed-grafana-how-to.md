---
source: https://learn.microsoft.com/azure/azure-monitor/visualize/visualize-use-managed-grafana-how-to
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "oUfNDx13scyMS0srdPLfEnsbZek="
last_modified: Tue, 15 Dec 2026 00:12:05 GMT
learn_updated_at: 2026-04-02T22:17:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/visualize/visualize-use-managed-grafana-how-to
sha256: 3703d3f9c43609b1995481e4a1d3f6179966e923d2fee503ca584b3dae384587
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Azure Managed Grafana - Azure Monitor

This article explains how to use Azure Managed Grafana. It covers setup, authentication, building dashboards, and advanced features for monitoring data.

## Prerequisites

None.

## Set up Azure Managed Grafana

Azure Managed Grafana is optimized for the Azure environment and works seamlessly with Azure Monitor. You can:

- Manage user authentication and access control by using Microsoft Entra identities.
- Pin charts from the Azure portal directly to Azure Managed Grafana dashboards.

Use this [quickstart guide](/en-us/azure/managed-grafana/quickstart-managed-grafana-portal) to create an Azure Managed Grafana workspace by using the Azure portal.

### Set up Grafana locally

To set up a local Grafana server, [download and install Grafana in your local environment](https://grafana.com/grafana/download).

## Sign in to Grafana

Important

Internet Explorer and the older Microsoft Edge browsers aren't compatible with Grafana. You must use a chromium-based browser including Microsoft Edge. For more information, see [Supported web browsers for Grafana](https://grafana.com/docs/grafana/latest/installation/requirements/#supported-web-browsers).

Sign in to Grafana by using the endpoint URL of your Azure Managed Grafana workspace or your server's IP address.

## Configure an Azure Monitor data source plug-in

Azure Managed Grafana includes an Azure Monitor data source plug-in. By default, the plug-in is preconfigured with a managed identity that can query and visualize monitoring data from all resources in the subscription in which the Grafana workspace was deployed. Skip ahead to the section "Build a Grafana dashboard."

[![Screenshot that shows the Azure Managed Grafana home page.](media/grafana-plugin/azure-managed-grafana.png)](media/grafana-plugin/azure-managed-grafana.png#lightbox)

You can expand the resources that can be viewed by your Azure Managed Grafana workspace by [configuring additional permissions](/en-us/azure/managed-grafana/how-to-permissions) to assign the included managed identity the [Monitoring Reader role](../roles-permissions-security) on other subscriptions or resources.

If you're using an instance that isn't Azure Managed Grafana, you have to set up an Azure Monitor data source.

1. Select **Add data source**, filter by the name **Azure**, and select the **Azure Monitor** data source.

    [![Screenshot that shows Azure Monitor data source selection.](media/grafana-plugin/azure-monitor-data-source-list.png)](media/grafana-plugin/azure-monitor-data-source-list.png#lightbox)
2. Pick a name for the data source and choose between managed identity or app registration for authentication.

If you're hosting Grafana on your own Azure Virtual Machines or Azure App Service instance with managed identity enabled, you can use this approach for authentication. However, if your Grafana instance isn't hosted on Azure or doesn't have managed identity enabled, you need to use app registration with an Azure service principal to set up authentication.

### Use managed identity

1. Enable managed identity on your VM or App Service instance and change the Grafana server managed identity support setting to **true**.

    - The managed identity of your hosting VM or App Service instance needs to have the [Monitoring Reader role](../roles-permissions-security) assigned for the subscription, resource group, or resources of interest.
    - You also need to update the setting `managed_identity_enabled = true` in the Grafana server config. For more information, see [Grafana configuration](https://grafana.com/docs/grafana/latest/administration/configuration/). After both steps are finished, you can then save and test access.
2. Select **Save & test** and for Grafana to test the credentials. You should see a message similar to the following one.

    [![Screenshot that shows Azure Monitor data source with config-approved managed identity.](media/grafana-plugin/managed-identity.png)](media/grafana-plugin/managed-identity.png#lightbox)

### Use app registration

1. Create a service principal. Grafana uses a Microsoft Entra service principal to connect to Azure Monitor APIs and collect data. You must create, or use an existing service principal, to manage access to your Azure resources:

    - See [Create a Microsoft Entra app and service principal in the portal](/en-us/azure/active-directory/develop/howto-create-service-principal-portal) to create a service principal. Copy and save your tenant ID (Directory ID), client ID (Application ID), and client secret (Application key value).
    - View [Assign application to role](/en-us/azure/active-directory/develop/howto-create-service-principal-portal) to assign the [Monitoring Reader role](../roles-permissions-security) to the Microsoft Entra application on the subscription, resource group, or resource you want to monitor.
2. Provide the connection details you want to use:

    - When you configure the plug-in, you can indicate which Azure Cloud you want the plug-in to monitor: Public, Azure US Government, Azure Germany, or Microsoft Azure operated by 21Vianet.
        Note

        Some data source fields are named differently than their correlated Azure settings:

        - Tenant ID is the Azure Directory ID.
        - Client ID is the Microsoft Entra Application ID.
        - Client Secret is the Microsoft Entra Application key value.
3. Select **Save & test** and for Grafana to test the credentials. You should see a message similar to the following one.

    [![Screenshot that shows Azure Monitor data source configuration with the approved app registration.](media/grafana-plugin/app-registration.png)](media/grafana-plugin/app-registration.png#lightbox)

## Use out-of-the-box dashboards

Azure Monitor contains out-of-the-box dashboards to use with Azure Managed Grafana and the Azure Monitor plugin. You can find a list of all available dashboards on [Grafana Labs](https://aka.ms/AzureGrafanaDashboards).

[![Screenshot that shows out of the box Azure Monitor grafana dashboards.](media/grafana-plugin/grafana-out-of-the-box-dashboards.png)](media/grafana-plugin/grafana-out-of-the-box-dashboards.png#lightbox)

Azure Monitor also supports out-of-the-box dashboards for seamless integration with Azure Monitor managed service for Prometheus. These dashboards are automatically deployed to Azure Managed Grafana when linked to Azure Monitor managed service for Prometheus.

[![Screenshot that shows out of the box Azure Monitor grafana dashboards for Azure Monitor managed service for Prometheus.](media/grafana-plugin/grafana-out-of-the-box-dashboards-prometheus.png)](media/grafana-plugin/grafana-out-of-the-box-dashboards-prometheus.png#lightbox)

## Build a Grafana dashboard

1. Go to the Grafana home page and select **New Dashboard**.
2. In the new dashboard, select **Add visualization** and choose the **Azure Monitor** data source. You can try other charting options, but this article uses **Time series** as an example.
3. An empty **Time series panel** shows up on your dashboard.

    [![Screenshot that shows Grafana new panel dropdown list options.](media/grafana-plugin/grafana-new-graph-dark.png)](media/grafana-plugin/grafana-new-graph-dark.png#lightbox)
4. **Edit** the panel to configure your query.

    1. **Visualize Azure Monitor metric data**: A list of selectors shows up where you can select the service and resource to monitor in this chart. To view metrics from a VM, leave the default **Metrics** selection, select **Resource** to choose a VM, use the dropdowns provided to choose the namespace, metric, and aggregation. After you select VM and metrics, you can start viewing the data in the dashboard.

        [![Screenshot that shows Grafana panel config for Azure Monitor metrics.](media/grafana-plugin/grafana-graph-config-for-azure-monitor-dark.png)](media/grafana-plugin/grafana-graph-config-for-azure-monitor-dark.png#lightbox)
    2. **Visualize Azure Monitor log data**: Select **Logs** in the service dropdown list. Select the resource or workspace you want to query, toggle the **Time Range** to **Dashboard** and set the query text. You can copy here any log query you already have or create a new one. As you enter your query, IntelliSense suggests autocomplete options. Select the visualization type, **Time series** &gt; **Table**, and run the query.

    Note

    The plugin can also use time macros such as `$__timeFilter()` and `$__interval`. These macros allow Grafana to dynamically calculate the time range and time grain, when you zoom in on part of a chart. You can remove these macros and use a standard time filter, such as `TimeGenerated > ago(1h)`, but that means the graph wouldn't support the zoom-in feature.

    [![Screenshot of Grafana panel config for Azure Monitor logs.](media/grafana-plugin/grafana-config-for-azure-log-analytics.png)](media/grafana-plugin/grafana-config-for-azure-log-analytics.png#lightbox)
5. The following dashboard has two charts. The one on the left shows the CPU percentage of two VMs. The chart on the right shows the transactions in an Azure Storage account broken down by the Transaction API type.

    [![Screenshot of Grafana dashboards with two panels.](media/grafana-plugin/grafana6.png)](media/grafana-plugin/grafana6.png#lightbox)

## Pin charts from the Azure portal to Azure Managed Grafana

In addition to building your panels in Grafana, you can also quickly pin Azure Monitor visualizations from the Azure portal to new or existing Grafana dashboards by adding panels to your Grafana dashboard directly from Azure Monitor. Go to **Metrics** for your resource. Create a chart and select **Save to dashboard**, followed by **Pin to Grafana**. Choose the workspace and dashboard and select **Pin** to complete the operation.

[![Screenshot that shows the Pin to Grafana option in the Azure Monitor metrics explorer.](media/grafana-plugin/grafana-pin-to.png)](media/grafana-plugin/grafana-pin-to.png#lightbox)

## Features supported with Grafana 11

Azure Managed Grafana includes support for Grafana 11 (preview), which introduces capabilities for basic logs and using [exemplars](https://grafana.com/docs/grafana/latest/fundamentals/exemplars/) with Azure.

### Prerequisites

- An [Azure Managed Grafana](/en-us/azure/managed-grafana/overview) resource running Grafana version 11.

### Basic logs

Basic Logs provide a cost-effective way to manage data storage by allowing you to switch between different table plans based on data usage, see [Select a table plan based on data usage in a Log Analytics workspace](../logs/logs-table-plans).

#### Enable basic logs

1. In Grafana, go to **Connections** &gt; **Data sources** &gt; **Azure Monitor**.
2. On the **Settings** tab, toggle the **Enable Basic Logs** switch to the right (blue is **On**).

[![Screenshot showing the toggle to turn on Basic Logs.](media/grafana-plugin/grafana-enable-basic-logs.png)](media/grafana-plugin/grafana-enable-basic-logs.png#lightbox)

#### Use basic logs

1. Create a new dashboard.
2. Below the empty graph, under **(Azure Monitor)**, switch **Service** to **Logs**.
3. For **Resource**, select a Log Analytics workspace.
4. You can now switch Logs from **Analytics** to **Basic**.

[![Screenshot showing the option to switch to Basic Logs.](media/grafana-plugin/grafana-select-basic-logs.png)](media/grafana-plugin/grafana-select-basic-logs.png#lightbox)

Note

Switching to Basic Logs comes with limitations:

- **Time range** will be **Dashboard** time. Switching **Time range** back to **Query** is not available.
- Basic logs incur per-query costs, see [Select a table plan based on data usage in a Log Analytics workspace](../logs/logs-table-plans).

## Advanced Grafana features

Grafana offers advanced features:

- Azure Monitor plugin variables - [Azure Monitor template variables | Grafana documentation](https://grafana.com/docs/grafana/latest/datasources/azure-monitor/template-variables/)
- Dashboard playlists - [Manage playlists | Grafana Cloud documentation](https://grafana.com/docs/grafana-cloud/visualizations/dashboards/create-manage-playlists/)

## Optional: Monitor other datasources in the same Grafana dashboards

There are many data source plug-ins that you can use to bring these metrics together in a dashboard.

Here are good reference articles on how to use Telegraf, InfluxDB, Azure Monitor managed service for Prometheus, and Docker:

- [How to configure data sources for Azure Managed Grafana](/en-us/azure/managed-grafana/how-to-data-source-plugins-managed-identity)
- [Use Azure Monitor managed service for Prometheus as data source for Grafana using managed system identity](../essentials/prometheus-grafana)
- [How to monitor system Metrics with the TICK Stack on Ubuntu 16.04](https://www.digitalocean.com/community/tutorials/how-to-monitor-system-metrics-with-the-tick-stack-on-ubuntu-16-04)
- [A monitoring solution for Docker hosts, containers, and containerized services](https://stefanprodan.com/blog/2016/a-monitoring-solution-for-docker-hosts-containers-and-containerized-services/)

Here's an image of a full Grafana dashboard that has metrics from Azure Monitor metrics, logs, and traces combined.

[![Screenshot that shows a Grafana dashboard with multiple panels.](media/grafana-plugin/grafana8.png)](media/grafana-plugin/grafana8.png#lightbox)

## Clean up resources

If you set up a Grafana environment on Azure, you're charged when resources are running whether you're using them or not. To avoid incurring additional charges, clean up the resource group created in this article.

1. On the left menu in the Azure portal, select **Resource groups** &gt; **Grafana**.
2. On your resource group page, select **Delete**, enter **Grafana** in the text box, and then select **Delete**.
