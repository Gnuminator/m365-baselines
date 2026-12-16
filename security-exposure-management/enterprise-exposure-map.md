---
source: https://learn.microsoft.com/security-exposure-management/enterprise-exposure-map
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xgpgwY+ot1LAcJu/5ko5GfWnZc8="
last_modified: Fri, 04 Dec 2026 08:25:43 GMT
learn_updated_at: 2026-10-09T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/enterprise-exposure-map
sha256: c6920081951e9d683d6613952f7e3aa38d3b306ef89c84adff3a7fa0bb9fd95f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Explore with the attack surface map in Microsoft Security Exposure Management - Microsoft Security Exposure Management

To visualize exposure data, use the attack surface map in [Microsoft Security Exposure Management](microsoft-security-exposure-management), together with the enterprise exposure graph schema.

## Prerequisites

- [Read about](cross-workload-attack-surfaces) attack surface management.
- [Review required permissions](prerequisites#permissions) for working with the graph.

## Access the map

1. In the device inventory, select a device.
2. Select **View Map**.

You can also search for an asset from **Attack surface &gt; Map**, from **Identities**, or from the **Overview** dashboard.

## Explore the map

The exposure map gives you visibility into asset connections.

1. In **Attack surface map**, explore assets and connections.
2. Use the map features to explore.

    - **Indicators**: Icon indicators show node type and edge type. Visual indicators show information such as the high criticality crown or a vulnerability bug, providing visual input to where critical organizational data is at risk.
    - **Expandable groups**: Provide a way to expand similar assets when you want to view them more in depth. Expanding the view helps you to discover choke points and specific highly vulnerable or critical assets. If not needed, leave them collapsed for a more organized screen.
    - **Hovering**: Hover over nodes and edges to get additional information.
    - **Explore assets and their edges**. To explore assets and edge, select the plus sign. Or select the option to explore connected assets from the contextual menu.
    - **Asset details**: To view details, select the asset icon.
    - **Focus on asset**: Provides a way to refocus the graph visualization on the specific node you want to explore, similar to the **Graph** view when selecting an individual [attack path](work-attack-paths-overview). The Cloud attack paths focus on real, externally-driven and exploitable threats rather than broad potential attack path scenarios.
    - **Search**: Helps you to discover items by node type. By selecting **all results**, search the particular type for specific results. You can also filter your search by devices, identity, or cloud assets from the initial screen.
    - **Discovery source**: Use the layer option to show or hide the origin of the data directly on the attack surface map.

    [![Screenshot of the attack surface exposure map.](media/value-data-connectors/attack%20map%20data%20connectors.png)](media/value-data-connectors/attack%20map%20data%20connectors.png#lightbox)
3. Open the side panel to view asset details.

    - **General**: View general information about the asset, including **Type**, **IDs**, and **Discovery source**.
    - **All data**: View all data about the asset, including **Categories**, **Node Properties**, **Metadata**, and **IDs**.
    - **Top Vulnerabilities**: View up to the top 100 CVEs (by severity) on the asset.
    - **Findings**: View all the security findings on the asset.

    [![Screenshot of attack surface map side pane.](media/enterprise-exposure-map/attack-surface-exposure-map-sidepane.png)](media/enterprise-exposure-map/attack-surface-exposure-map-sidepane.png#lightbox)
