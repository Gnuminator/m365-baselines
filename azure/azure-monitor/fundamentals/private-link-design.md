---
source: https://learn.microsoft.com/azure/azure-monitor/fundamentals/private-link-design
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "9f8u6MJQfGNe7iAdKEZ5W0Crhdk="
last_modified: Mon, 14 Dec 2026 18:20:34 GMT
learn_updated_at: 2026-09-22T06:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/private-link-design
sha256: 941bb2f5330ca284c57a06235a8d2624115466cf234f6e01e93bda051a5cd34d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Design Azure Monitor Private Link configuration - Azure Monitor

When you create an [Azure Monitor Private Link Scope (AMPLS)](private-link-security), you limit access to Azure Monitor resources to only the networks connected to the private endpoint. This article provides guidance on how to design your Azure Monitor private link configuration and other considerations you should take into account before you actually implement it using the guidance at [Configure private link for Azure Monitor](private-link-configure).

## AMPLS limits

AMPLS objects have the following limits:

- A virtual network can connect to only one AMPLS object. That means the AMPLS object must provide access to all the Azure Monitor resources to which the virtual network should have access.
- An AMPLS object can connect to up to 3,000 Log Analytics workspaces and up to 10,000 Application Insights components.
- An Azure Monitor resource can connect to up to 100 AMPLS.
- An AMPLS object can connect to up to 10 private endpoints.

## Plan by network topology

The following sections describe how to plan your Azure Monitor private link configuration based on your network topology.

### Avoid DNS overrides by using a single AMPLS

Some networks are composed of multiple virtual networks or other connected networks. If these networks share the same DNS, configuring a private link on any of them would update the DNS and affect traffic across all networks.

In the following diagram, virtual network 10.0.1.x connects to AMPLS1, which creates DNS entries that map Azure Monitor endpoints to IPs from range 10.0.1.x. Later, virtual network 10.0.2.x connects to AMPLS2, which overrides the same DNS entries by mapping *the same global/regional endpoints* to IPs from the range 10.0.2.x. Because these virtual networks aren't peered, the first virtual network now fails to reach these endpoints. To avoid this conflict, create only a single AMPLS object per DNS.

[![Diagram that shows DNS overrides in multiple virtual networks.](media/private-link-design/dns-overrides-multiple-networks.png)](media/private-link-design/dns-overrides-multiple-networks.png#lightbox)

### Hub-and-spoke networks

Hub-and-spoke networks should use a single private link connection set on the hub (main) network, and not on each spoke virtual network.

You might prefer to create separate private links for your spoke virtual networks to allow each virtual network to access a limited set of monitoring resources. In this case, create a dedicated private endpoint and AMPLS for each virtual network. You must also verify they don't share the same DNS zones to avoid DNS overrides.

[![Diagram that shows a hub-and-spoke single private link.](media/private-link-design/hub-and-spoke-with-single-private-endpoint-with-data-collection-endpoint.png)](media/private-link-design/hub-and-spoke-with-single-private-endpoint-with-data-collection-endpoint.png#lightbox)

### Peered networks

With network peering, networks can share each other's IP addresses and most likely share the same DNS. In this case, create a single private link on a network that's accessible to your other networks. Avoid creating multiple private endpoints and AMPLS objects because only the last one set in the DNS applies.

### Isolated networks

If your networks aren't peered, you must also separate their DNS to use private links. Then create a separate private endpoint for each network, and a separate AMPLS object. Your AMPLS objects can link to the same workspaces or components, or to different ones.

## Access modes

Private link access modes let you control how private links affect your network traffic. The mode you select is critical to ensuring continuous, uninterrupted network traffic.

Access modes apply to all networks connected to your AMPLS or to specific connected networks. Data ingestion and queries each have their own setting. For example, set the **Private Only** mode for ingestion and the **Open** mode for queries.

The following table compares the two access modes:

| Access mode | Reaches private link resources in the AMPLS | Reaches resources outside the AMPLS | Prevents data exfiltration | Typical use |
| --- | --- | --- | --- | --- |
| **Private Only** | Yes | No | Yes. Blocks traffic out of the AMPLS to Azure Monitor resources. | Maximum security after all Azure Monitor resources are added to the AMPLS. |
| **Open** | Yes, through private endpoints. | Yes, if those resources accept traffic from public networks. | No | Mixed access or gradual onboarding. |

Important

Log Analytics ingestion uses resource-specific endpoints, so it doesn't adhere to AMPLS access modes. To ensure Log Analytics ingestion requests can't access workspaces outside the AMPLS, set the network firewall to block traffic to public endpoints, regardless of the AMPLS access modes.

### Private Only access mode

**Private Only** mode allows the virtual network to reach only private link resources in the AMPLS. This is the most secure option and prevents data exfiltration by blocking traffic out of the AMPLS to Azure Monitor resources.

[![Diagram that shows the AMPLS Private Only access mode.](media/private-link-design/azure-monitor-private-link-scope-private-only-access-mode.png)](media/private-link-design/azure-monitor-private-link-scope-private-only-access-mode.png#lightbox)

### Open access mode

**Open** mode allows the virtual network to reach both private link resources and resources not in the AMPLS (if they accept traffic from public networks). The Open access mode doesn't prevent data exfiltration, but it still offers the other benefits of private links. Traffic to private link resources is sent through private endpoints before it's validated and then sent over the Microsoft backbone. The Open mode is useful for mixed mode where some resources are accessed publicly and others accessed over a private link. It can also be useful during a gradual onboarding process.

[![Diagram that shows the AMPLS Open access mode.](media/private-link-design/azure-monitor-private-link-scope-open-access-mode.png)](media/private-link-design/azure-monitor-private-link-scope-open-access-mode.png#lightbox)

Apply caution when you select the access mode. Private Only mode blocks traffic to resources not in the AMPLS across all networks that share the same DNS, regardless of subscription or tenant. If you can't add all Azure Monitor resources to the AMPLS, start by adding select resources and applying the mode. Switch to Private Only mode for maximum security only after you add all Azure Monitor resources to your AMPLS.

### Set access modes for specific networks

The access modes set on the AMPLS resource affect all networks. Override these settings for specific networks when a particular network needs different behavior.

In the following diagram, VNet1 uses the Open mode and VNet2 uses the Private Only mode. Requests from VNet1 can reach Workspace 1 and Component 2 over a private link. Requests can reach Component 3 only if it accepts traffic from public networks. VNet2 requests can't reach Component 3.

[![Diagram that shows mixed access modes.](media/private-link-design/azure-monitor-private-link-scope-mixed-access-modes.png)](media/private-link-design/azure-monitor-private-link-scope-mixed-access-modes.png#lightbox)

## Control network access to AMPLS resources

Azure Monitor components can be set to either:

- Accept or block ingestion from public networks (networks not connected to the resource AMPLS).
- Accept or block queries from public networks (networks not connected to the resource AMPLS).

This granularity allows you to set access per workspace according to your specific needs. For example, you might accept ingestion only through private link-connected networks but still choose to accept queries from all networks, public and private.

If you block queries from public networks, clients like machines and SDKs outside of the connected AMPLS can't query data in the resource, including logs, metrics, and the live metrics stream. This blocking affects all experiences that run these queries, such as workbooks, dashboards, insights in the Azure portal, and queries run from outside the Azure portal.

Following are exceptions to this network access:

- **Diagnostic logs**. Logs and metrics sent to a workspace from a [diagnostic setting](../data-collection/diagnostic-settings) use a secure private Microsoft channel and aren't controlled by these settings.
- **Custom metrics or Azure Monitor guest metrics**. [Custom metrics](../metrics/metrics-custom-overview) sent from the Azure Monitor Agent can't be configured over private links.

Note

Queries sent through the Resource Manager API can't use Azure Monitor private links. These queries can only gain access if the target resource allows queries from public networks.

The following experiences are known to run queries through the Resource Manager API:

- LogicApp connector
- Update Management solution
- Change Tracking solution
- VM Insights
- Container Insights
- Log Analytics **Workspace Summary (deprecated)** pane (that shows the solutions dashboard)
- Metrics pane in Application Insights (log-based metrics charting)

## Application Insights

- Add resources hosting the monitored workloads to a private link. For example, see [Using private endpoints for Azure Web App](/en-us/azure/app-service/networking/private-endpoint).
- Non-portal consumption experiences must also run on the private-linked virtual network that includes the monitored workloads.
- [Provide your own storage account](../profiler/profiler-bring-your-own-storage) to support private links for the .NET Profiler and Debugger.

Note

To fully secure workspace-based Application Insights, lock down access to the Application Insights resource and the underlying Log Analytics workspace.
