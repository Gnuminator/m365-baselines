---
source: https://learn.microsoft.com/azure/sentinel/datalake/identity-attack-graph
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "sihLJ1iY5G8D7VLh6HvXAcsfuP8="
last_modified: Sat, 05 Dec 2026 09:20:02 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/datalake/identity-attack-graph
sha256: 97c345d682f953276afd0c64db5e8715dc34710ca1531494b70e7aeed3d65756
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Identity attack graph in Microsoft Sentinel - Microsoft Security

The identity attack graph in Microsoft Sentinel visualizes how identities connect to Azure resources through permissions and group memberships. Security analysts can use the graph to identify lateral movement paths, which are the potential routes an attacker could take to move from one identity or resource to another by exploiting existing permissions, group memberships, or trust relationships, often to escalate privileges or reach sensitive assets.

The predefined identity attack graph represents your environment as interconnected entities and relationships, making it easier to answer complex questions, such as "What resources could an attacker reach if this account is compromised?" or "Which identities have paths to critical assets?"

SOC analysts, threat hunters, cloud security engineers, and IAM teams can use the graph to understand and reduce identity risk across Azure and Entra.

## How the identity attack graph works

The identity attack graph uses asset data from the Microsoft Sentinel lake's Entra ID asset and Azure resource graph connectors to build a comprehensive model of your environment:

- **Identities**: Users, service principals, managed identities, and groups
- **Resources**: Azure subscriptions, resource groups, virtual machines, storage accounts, and other assets
- **Access and permission relationships**: Role assignments and group memberships that create paths to resources they can access

After setup, use Graph Query Language (GQL) to uncover hidden risks that are difficult to detect with traditional methods.

You can query the graph to:

- **Surface lateral movement paths**: Find all routes an attacker could take from a compromised identity to reach critical resources
- **Identify overprivileged accounts**: Discover identities with excessive permissions or indirect paths to privileged roles
- **Prioritize remediation**: Focus on the shortest paths to your most sensitive assets

## Prerequisites

To set up the identity attack graph, make sure you meet the following prerequisites:

- Microsoft Sentinel data lake enabled in your environment
- [Permissions](/en-us/azure/sentinel/datalake/enable-data-connectors#required-permissions-for-asset-sources) to turn on or update the **Microsoft Entra ID Assets** and **Azure Resource Graph connectors**
- Global Administrator, Security Administrator to create the graph

## Set up the identity attack graph

Follow these steps to set up the identity attack graph:

1. In the Microsoft Defender portal, navigate to **Microsoft Sentinel** &gt; **Graphs**.
2. Locate the **identity attack graph** card and select **Set up graph**.
3. Follow the setup steps and turn on or update the required connectors.
4. Select **Turn on graph** to create your graph.
5. Select **Query graph** on the graph tile to view the graph query page.

    [![Screenshot showing the Microsoft Sentinel identity attack graph overview panel.](media/identity-attack-graph/identity-graph-overview-panel.png)](media/identity-attack-graph/identity-graph-overview-panel.png#lightbox)

After you turn on the graph, the graph begins ingesting data and building relationships. Initial processing may take up to 48 hours.

## Explore and query the identity attack graph

Follow these steps to query the graph when the graph is ready to use:

1. Use the **Schema** tab to understand the types of entities and relationships in the graph.

    [![Screenshot showing the schema tab on the graph query page.](media/identity-attack-graph/visualize-graph-schema.png)](media/identity-attack-graph/visualize-graph-schema.png#lightbox)
2. Select any node to view the detailed metadata.
3. Use the **Graph** tab to visualize relationships and privilege paths. Write your own GQL queries or use the predefined queries to get started.

    [![Screenshot showing the predefined query on the graph.](media/identity-attack-graph/predefined-query.png)](media/identity-attack-graph/predefined-query.png#lightbox)

    Note

    It's recommended that you start with the predefined queries, which are designed to surface common and high‑value investigation scenarios. These queries help you get immediate value without writing GQL from scratch.
4. Select **Run GQL query** to see the results.

    [![Screenshot showing the graph tab to visualize query.](media/identity-attack-graph/visualize-query.png)](media/identity-attack-graph/visualize-query.png#lightbox)
