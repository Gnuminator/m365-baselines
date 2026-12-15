---
source: https://learn.microsoft.com/windows/deployment/do/mcc-ent-create-resource-and-cache
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "kFj5OY9A2S+XlpbYnYDbpEoJdNE="
last_modified: Sat, 05 Dec 2026 08:59:57 GMT
learn_updated_at: 2025-07-23T19:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/mcc-ent-create-resource-and-cache
sha256: 67a296e115801e5705d1561384f7f0c05b787440bf2f98d8e4fd1241cfa1ca6d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create and configure Microsoft Connected Cache nodes

This article outlines how to create and configure your Microsoft Connected Cache for Enterprise and Education cache nodes. The creation and configuration of your cache node takes place in Azure. The deployment of your cache node requires downloading and using an OS-specific deployment package on your host machine.

## Prerequisites

1. **Azure Pay-As-You-Go subscription**: Microsoft Connected Cache is a free-of-charge service hosted in Azure. You need a pay-as-you-go Azure subscription in order to onboard to our service. To create a subscription, go to [pay-as-you-go subscription page](https://azure.microsoft.com/offers/ms-azr-0003p/).
2. **Hardware to host Connected Cache**: The recommended configuration serves approximately 35,000 managed devices, downloading a 2-GB payload in 24-hour timeframe at a sustained rate of 6.5 Gbps.

For more information on sizing and OS requirements, see [the prerequisites for using Connected Cache](mcc-ent-prerequisites).

## Create Connected Cache Azure resource

Note

Resource move isn't currently supported for Connected Cache Azure resources. If you need to move your Connected Cache Azure resource, you can consider deleting the existing resource and creating another one in a different location.

# [Azure portal](#tab/portal)
1. In the [Azure portal](https://portal.azure.com), select **Create a Resource** and search for `Microsoft Connected Cache for Enterprise and Education`.

1. Select the Microsoft Connected Cache for Enterprise resource. When prompted, choose the subscription, resource group, and location for the resource. Then enter a name for the resource, then select Review + Create.
2. After a few moments, you'll see a "Validation successful" message, indicating you can move onto the next step and select Create.
3. The creation of the resource might take a few minutes. After a successful creation, you'll see a page stating the deployment is complete. Select **Go to resource** to create cache nodes.

# [Azure CLI](#tab/cli)
### Prerequisites

- An Azure CLI environment:

    - Use the Bash environment in [Azure Cloud Shell](/en-us/azure/cloud-shell/get-started/classic).
    - Or, if you prefer to run CLI reference commands locally, [install the Azure CLI](/en-us/cli/azure/install-azure-cli)

        - Sign in to the Azure CLI by using the [az login](/en-us/cli/azure/reference-index#az-login) command.
        - Run [az version](/en-us/cli/azure/reference-index#az-version) to find the version and dependent libraries that are installed. To upgrade to the latest version, run [az upgrade](/en-us/cli/azure/reference-index#az-upgrade).
        - Install Azure CLI extension `mcc` by following the instructions [here](/en-us/cli/azure/azure-cli-extensions-overview#how-to-install-extensions).
        - Resource group under which a Connected Cache resource can be created. Use the [az group create](/en-us/cli/azure/group#az-group-create) command to create a new Resource group if you don't already have one.

#### Create Connected Cache Azure resource

Replace the following placeholders with your own information:

- *&lt;resource-group&gt;*: Name of an existing resource group in your subscription.
- *&lt;mcc-resource-name&gt;*: A name for your Microsoft Connected Cache for Enterprise resource.
- *&lt;location&gt;*: The Azure region where your Microsoft Connected Cache will be located.

```azurecli
az mcc ent resource create --mcc-resource-name <mymccresource> --resource-group <myrg> --location <region>
```

---

## Create Connected Cache cache node

# [Azure portal](#tab/portal)
1. Open Azure portal and navigate to the Microsoft Connected Cache for Enterprise resource that you created.
2. Under Cache Node Management, select **Cache Nodes** then **Create Cache Node**.
3. Provide a name for your cache node and select the host OS you plan to deploy the cache node on, then select **Create**. Note that cache node names have to be unique under the Microsoft Connected Cache resource.

The creation of the cache node might take a few minutes. Select **Refresh** to see your recently created cache node. Once the cache node state changes to **Not Configured**, you can now configure your cache node. For more information about different cache node states, see Cache node states.

# [Azure CLI](#tab/cli)
Use the following command to create a new cache node if you don't already have one.

Replace the following placeholders with your own information:

- *&lt;resource-group&gt;*: The name of the existing resource group in your subscription.
- *&lt;mcc-resource-name&gt;*: The name of the Microsoft Connected Cache for Enterprise Azure resource.
- *&lt;cache-node-name&gt;*: The desired name for your Microsoft Connected Cache node.
- *&lt;host-os&gt;*: The host machine operating system on which the cache node will be deployed. Accepted values: `windows`, `linux`

```azurecli
az mcc ent node create --cache-node-name <mycachenode> --mcc-resource-name <mymccresource> --resource-group <myrg> --host-os <linux>
```

Note

To ensure cache node has been created successfully, run the following command before continuing with cache node configuration.

```azurecli
az mcc ent node show --cache-node-name <mycachenode> --mcc-resource-name <mymccresource> --resource-group <myrg>
```

In the output, look for **cacheNodeState**. If ***cacheNodeState = Not Configured***, you can continue with cache node configuration. If ***cacheNodeState = Registration in Progress***, then the cache node is still in process of being created. Wait a couple of minutes and run the command again. To know more about different cache node state, see Cache node states.

---

## Configure Connected Cache node

# [Azure portal](#tab/portal)
Enter required values to configure your cache node. For more information about the definitions of each field, review the Configuration fields at the bottom of this article. Don't forget to select save after adding configuration information.

# [Azure CLI](#tab/cli)
### Configure Linux-hosted Connected Cache node

Use the following command to configure cache node for deployment to a **Linux** host machine.

Replace the following placeholders with your own information:

- *&lt;resource-group&gt;*: Name of the resource group in your subscription.
- *&lt;mcc-resource-name&gt;*: Name of your Microsoft Connected Cache for Enterprise resource.
- *&lt;cache-node-name&gt;*: Name for your Microsoft Connected Cache node.
- *&lt;physical-path&gt;*: The cache drive path. You can add up to nine cache drives.
- *&lt;size-in-gb&gt;*: The size of cache drive. Must be at least 50 Gb.
- *&lt;proxy&gt;*: If proxy needs to be enabled or not. Accepted values: `enabled`, `disabled` Proxy should be set to enabled if the cache node needs to pass through a network proxy to download content. The provided proxy will also be used during deployment of the Connected Cache cache node to your host machine.
- *&lt;proxy-host&gt;*: The proxy host name or ip address. Required if proxy is set to enabled.
- *&lt;proxy-port&gt;*: Proxy port number. Required if proxy is set to enabled.
- *&lt;auto-update-ring&gt;*: Update ring the cache node should have. Accepted values: `slow`, `fast`. If update ring is set to slow, you must provide the day of week, time of day and week of month the cache node should be updated.
- *&lt;auto-update-day&gt;*: The day of the week cache node should be updated. Week starts from Monday. Accepted values: 1,2,3,4,5,6,7
- *&lt;auto-update-time&gt;*: The time of day cache node should be updated in 24 hour format (hh:mm)
- *&lt;auto-update-week&gt;*: The week of month cache node should be updated. Accepted values: 1,2,3,4

```azurecli
az mcc ent node update --cache-node-name <mycachenode> --mcc-resource-name <mymccresource> --resource-group <myrg>
--cache-drive "[{physical-path:</physical/path>,size-in-gb:<size of cache drive>},{</physical/path>,size-in-gb:<size of cache drive>}...]"> --proxy <enabled> --proxy-host <"proxy host name"> --proxy-port <proxy port>  --auto-update-day <day of week> --auto-update-time <time of day> --auto-update-week <week of month> --auto-update-ring <update ring>
```

### Configure Windows-hosted Connected Cache node

Use the following command to configure cache node for deployment to a **Windows** host machine.

Replace the following placeholders with your own information:

- *&lt;resource-group&gt;*: Name of the resource group in your subscription.
- *&lt;mcc-resource-name&gt;*: Name of your Microsoft Connected Cache for Enterprise resource.
- *&lt;cache-node-name&gt;*: Name for your Microsoft Connected Cache node.
- *&lt;physical-path&gt;*: The cache drive path. Accepted value: /var/mcc
- *&lt;size-in-gb&gt;*: The size of cache drive. Must be at least 50 Gb.
- *&lt;proxy&gt;*: If proxy needs to be enabled or not. Accepted values: `enabled`, `disabled` Proxy should be set to enabled if the cache node needs to pass through a network proxy to download content. The provided proxy will also be used during deployment of the Connected Cache cache node to your host machine.
- *&lt;proxy-host&gt;*: The proxy host name or ip address. Required if proxy is set to enabled.
- *&lt;proxy-port&gt;*: Proxy port number. Required if proxy is set to enabled.
- *&lt;auto-update-ring&gt;*: Update ring the cache node should have. Accepted values: `slow`, `fast`. If update ring is set to slow, you must provide the day of week, time of day and week of month the cache node should be updated.
- *&lt;auto-update-day&gt;*: The day of the week cache node should be updated. Week starts from Monday. Accepted values: 1,2,3,4,5,6,7
- *&lt;auto-update-time&gt;*: The time of day cache node should be updated in 24 hour format (hh:mm)
- *&lt;auto-update-week&gt;*: The week of month cache node should be updated. Accepted values: 1,2,3,4

```azurecli
az mcc ent node update --cache-node-name <mycachenode> --mcc-resource-name <mymccresource> --resource-group <myrg>
--cache-drive "[{physical-path:/var/mcc,size-in-gb:<size of cache drive>}]" --proxy <enabled> --proxy-host <"proxy host name"> --proxy-port <proxy port>  --auto-update-day <day of week> --auto-update-time <time of day> --auto-update-week <week of month> --auto-update-ring <update ring>
```

---
 You can choose to enable or disable proxy settings on your cache node. Proxy should be set to enabled if the cache node needs to pass through a network proxy to download content. The provided proxy will also be used during deployment of the Connected Cache node to your host machine.
