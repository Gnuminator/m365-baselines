---
source: https://learn.microsoft.com/azure/data-explorer/security-network-restrict-public-access
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "skWmuuAhSh2v7FxHkZi7z4YJGa8="
last_modified: Wed, 16 Dec 2026 13:10:08 GMT
learn_updated_at: 2026-12-16T12:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/data-explorer/security-network-restrict-public-access
sha256: 13a138ef3b981144363d7278deffd343034cc08418ee8f9301c14410994a08b8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Public Access to Your Azure Data Explorer Cluster - Azure Data Explorer

This article describes how to allow, limit, or prevent public access to your Azure Data Explorer cluster.

## Manage public access

To allow, limit, or prevent public access to your cluster, follow these steps:

1. In the [Azure portal](https://ms.portal.azure.com/), go to your cluster.
2. From the left-hand menu, under **Security + Networking**, select **Networking**. If you select the *Enabled from selected IP addresses* option, you must specify the IP address or CIDR using the IPv4 address format.

    [![Screenshot of the networking public access page.](media/security-network-restrict-access/networking.png)](media/security-network-restrict-access/networking.png#lightbox)
3. Within the **Public network access** area, select one of the following three options:

    - **Enabled from all networks**: This option allows access from public networks.
    - **Enabled from selected IP addresses**: This option allows you to define a firewall allow list of IP addresses, Classless Inter-Domain Routing (CIDR) notation, or [service tags](/en-us/azure/virtual-network/service-tags-overview) that can connect to the public endpoint of your cluster. In CIDR notation, the IP address is followed by a slash and a number that represents the subnet mask. For more information, see Specify selected IP addresses.
    - **Disabled**: This option prevents access to the cluster from public networks and instead requires connection through a private endpoint.
4. Select **Save**.

Note

Disabling public network access doesn't close existing connections. It only prevents new connections from public networks.

### Specify selected IP addresses

The **Enabled from selected IP addresses** option gives you flexibility in managing network access to your cluster. It offers multiple ways to define the IP addresses that can connect. You can specify individual IP addresses, use CIDR notation to define a range of IP addresses, or use [service tags](/en-us/azure/virtual-network/service-tags-overview), which represent a group of IP address prefixes from specific Azure services. The following examples show how you can specify each option.

#### Examples

The following examples show how to specify IP addresses, CIDR notations, and service tags.

##### Individual IP addresses

The following example specifies a single IP address in the format `xxx.xxx.xxx.xxx`.

```plaintext
192.168.1.10
```

##### CIDR notation

The following example specifies a range of IP addresses from `192.168.1.0` to `192.168.1.255` using CIDR notation. The `/24` indicates that the first 24 bits, or three octets, represent the network part of the address, while the last 8 bits are used for the host addresses within the network from `0` to `255`.

```plaintext
192.168.1.0/24
```

##### Service tags

The following example uses a service tag to allow access to the Azure Storage IP address range from the Azure Data Center in the West US region.

```plaintext
Storage.WestUS
```

For a full list of service tags, see [Available service tags](/en-us/azure/virtual-network/service-tags-overview#available-service-tags).

#### Configure selected IP addresses

You can configure the selected IP addresses either through the Azure portal or by modifying the ARM template. Choose the method that best aligns with your workflow, requirements, and network access management needs.

# [Azure portal](#tab/portal)
1. Go to your cluster in the [Azure portal](https://portal.azure.com/).
2. Under **Security + networking** &gt; **Networking** &gt; **Public access**, select **Enabled from selected IP addresses**.

    [![Screenshot of the network configuration page, showing the enabled from selected IP addresses option without any address range or service tag configured.](media/security-network-restrict-access/networking-public-access-selected-ip-addresses-service-tag.png)](media/security-network-restrict-access/networking-public-access-selected-ip-addresses-service-tag.png#lightbox)
3. Configure the service tags you want to allow to connect to the cluster.

    [![Screenshot of the network configuration page, showing the Service Tag search bar to configure the allowed service tags.](media/security-network-restrict-access/networking-public-access-selected-ip-addresses-service-tag-search.png)](media/security-network-restrict-access/networking-public-access-selected-ip-addresses-service-tag-search.png#lightbox)
4. Configure the IP addresses or CIDR ranges that you want to allow to connect to the cluster.

    [![Screenshot of the network configuration page, showing the selected IP addresses specified for Enabled from selected IP addresses. They're specified as individual IP address and in CIDR notation. Additionally the selected Service tags are shown.](media/security-network-restrict-access/networking-public-access-selected-ip-addresses-service-tag-configured.png)](media/security-network-restrict-access/networking-public-access-selected-ip-addresses-service-tag-configured.png#lightbox)
5. Select **Save** to submit the configuration.

# [ARM template](#tab/arm)
1. Locate the [**allowedIpRangeList** cluster property](/en-us/azure/templates/microsoft.kusto/clusters?pivots=deployment-language-arm-template#clusterproperties-1) in your cluster's ARM template.

    ```json
    "properties": {
         ...
         "publicNetworkAccess": "Enabled",
         "allowedIpRangeList": [],
         ...
     }
    ```
2. Add IP addresses, CIDRs, or service tags to the `allowedIpRangeList` property.

    ```json
    "properties": {
         ...
         "publicNetworkAccess": "Enabled",
         "allowedIpRangeList": [
             "192.168.1.10",
             "192.168.2.0/24",
             "PowerBI",
             "LogicApps"
         ],
         ...
     }
    ```
3. [**Deploy**](/en-us/azure/azure-resource-manager/templates/deployment-tutorial-local-template?tabs=azure-powershell) the ARM template.

---
