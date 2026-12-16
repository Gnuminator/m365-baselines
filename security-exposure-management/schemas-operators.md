---
source: https://learn.microsoft.com/security-exposure-management/schemas-operators
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bY7cPUiENTl8GnleAXN5ip1chDI="
last_modified: Fri, 04 Dec 2026 08:25:47 GMT
learn_updated_at: 2026-10-09T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security-exposure-management/schemas-operators
sha256: 483271927efc6f31a6766d0e234dfb8af47389910c5509d31336cfcdaba3f333
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Schemas and operators in Microsoft Security Exposure Management - Microsoft Security Exposure Management

[Enterprise exposure graph schemas](cross-workload-attack-surfaces#enterprise-exposure-graph-schemas) in Microsoft Security Exposure Management provide attack surface information, to help you understand how potential threats might reach, and compromise, valuable assets. This article summarizes the exposure graph schema tables and operators.

## Schema tables

The exposure graph relies on the following tables:

- *ExposureGraphNodes*
- *ExposureGraphEdges*

### ExposureGraphNodes

*ExposureGraphNodes* contains organizational entities and their properties. These include entities like devices, identities, user groups, and cloud assets such as virtual machines (VMs), storage, and containers. Each node corresponds to an individual entity and encapsulates information about its characteristics, attributes, and security related insights within the organizational structure.

The following are *ExposureGraphNodes* column names, types, and descriptions:

- `NodeId` (`string`) - A unique node identifier. Example: "650d6aa0-10a5-587e-52f4-280bfc014a08"
- `NodeLabel` (`string`)- The node label. Examples: "microsoft.compute/virtualmachines", "elasticloadbalancing.loadbalancer"
- `NodeName` (`string`)- The node display name. Example: "nlb-test" (a network load balancer name)
- `Categories` (`Dynamic` (json)) - The categories of the node. Example:

```json
[
  "compute",
  "virtual_machine"
]
```

- `NodeProperties` (`Dynamic` (json)) - Properties of the node, including insights related to the resource, such as whether the resource is exposed to the internet, or vulnerable to remote code execution. Values are in raw data format (unstructured). Example:

```json
{
"rawData": {
"osType": "linux",
"exposed to the internet":
{
"routes": [ { … } ]
}
}
}
```

- EntityIds (`Dynamic` (json)) - All the known node identifiers. Example:

```json
{
"AzureResourceId": "A1",
"MdeMachineId": "M1",
}
```

### ExposureGraphEdges

The *ExposureGraphEdges* schema, along with the complementing *ExposureGraphNodes* schema, provides visibility into relationships between entities and assets in the graph. Many hunting scenarios require exploration of entity relationships and attack paths. For example, when hunting for devices exposed to a specific critical vulnerability, knowing the relationship between entities, can uncover critical organizational assets.

The following are *ExposureGraphEdges* column names, labels, and descriptions:

- `EdgeId` (`string`) - The unique identifier for the relationship/edge.
- `EdgeLabel` (`string`) - The edge label. Examples: "affecting," "routes traffic to," "is running," and "contains." You can view a list of edge labels by querying the graph. For more information, see [List all edge labels in your tenant](query-enterprise-exposure-graph#list-all-edge-labels-in-your-tenant).
- `SourceNodeId` (`string`) - Node ID of the edge's source. Example: "12346aa0-10a5-587e-52f4-280bfc014a08"
- `SourceNodeName` (`string`) - The source node display name. Example: "mdvmaas-win-123"
- `SourceNodeLabel` (`string`) - The source node label. Example: "microsoft.compute/virtualmachines"
- `SourceNodeCategories` (`Dynamic` (json)) - The categories list of the source node.
- `TargetNodeId` (`string`) - The node ID of the edge's target. Example: "45676aa0-10a5-587e-52f4-280bfc014a08"
- `TargetNodeName` (`string`) - Display name of the target node. Example: gke-test-cluster-1
- `TargetNodeLabel` (`string`) - The target node label. Example: "compute.instances"
- `TargetNodeCategories` (`Dynamic` (json)) - The categories list of the target node.
- `EdgeProperties` (`Dynamic` (json)) - Optional data relevant for the relationship between the nodes. Example: For the `EdgeLabel` "routes traffic to" with `EdgeProperties` of `networkReachability`, provide information about the port and protocol ranges that are used to transfer traffic from point A to B.

```json
{
 "rawData": {
  "networkReachability": {
    "type": "NetworkReachability",
    "routeRules": [
      {
        "portRanges": [
          "8083"
        ],
        "protocolRanges": [
          "6"
        ]
      },
      {
        "portRanges": [
          "80"
        ],
        "protocolRanges": [
          "6"
        ]
      },
      {
        "portRanges": [
          "443"
        ],
        "protocolRanges": [
          "6"
        ]
      }
    ]
  }
}
}
```

## Graph Kusto Query Language (KQL) operators

Microsoft Security Exposure Management relies on exposure graph tables and unique exposure graph operators to enable operations over graph structures. The graph is built from tabular data using the `make-graph` operator, and then queried using graph operators.

### The make-graph operator

The `make-graph operator` builds a graph structure from tabular inputs of edges and nodes. For more information about its use and syntax, see [make-graph operator](/en-us/azure/data-explorer/kusto/query/make-graph-operator).

### The graph-match operator

The `graph-match` operator searches for all occurrences of a graph pattern in an input graph source. For more information, see [graph-match operator](/en-us/azure/data-explorer/kusto/query/graph-match-operator).
